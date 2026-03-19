"use client";

import { useState, useRef } from "react";
import AvatarEditor from "react-avatar-editor";
import { createClient } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

interface AvatarUploadProps {
  currentUrl: string;
  onUploadSuccess: (url: string) => void;
}

export function AvatarUpload({ currentUrl, onUploadSuccess }: AvatarUploadProps) {
  const [file, setFile] = useState<File | string | null>(null);
  const [scale, setScale] = useState(1.2);
  const [uploading, setUploading] = useState(false);
  const editorRef = useRef<AvatarEditor>(null);
  
  const { user } = useAuth();
  const { addToast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSave = async () => {
    if (!editorRef.current || !user || !file) return;
    
    setUploading(true);
    try {
      // Get the cropped image as a canvas, then to blob
      const canvas = editorRef.current.getImageScaledToCanvas();
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
      
      if (!blob) throw new Error("Could not crop image");

      const supabase = createClient();
      const fileExt = "jpg";
      // Ensure unique filename to bust cache
      const fileName = `${user.id}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, blob, { 
          upsert: true,
          contentType: 'image/jpeg' 
        });

      if (uploadError) {
        if (uploadError.message.includes("Bucket not found") || uploadError.message.includes("does not exist")) {
           throw new Error("The 'avatars' storage bucket does not exist in your Supabase project. Please create it and make it public.");
        }
        throw uploadError;
      }

      const { data } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      onUploadSuccess(data.publicUrl);
      addToast("Profile picture updated!", "success");
      setFile(null);
      
    } catch (err: any) {
      console.error(err);
      addToast(err.message || "Error uploading image", "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Current Avatar or Upload Prompt */}
      {!file ? (
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-surface border border-border flex-shrink-0 flex items-center justify-center">
            {currentUrl ? (
              <img src={currentUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <span className="text-xl">🧑‍💻</span>
            )}
          </div>
          <div className="flex-1">
            <label className="inline-block cursor-pointer px-4 py-2 bg-panel border border-border text-sm font-mono text-text hover:text-accent hover:border-accent/40 transition-colors">
              <span>Choose new image...</span>
              <input 
                type="file" 
                className="hidden" 
                accept="image/png, image/jpeg, image/webp" 
                onChange={handleFileChange} 
              />
            </label>
            <p className="text-xs text-text-muted mt-2">
              JPEG, PNG, or WebP. 1MB max recommended.
            </p>
          </div>
        </div>
      ) : (
        /* Cropper UI */
        <div className="bg-panel border border-border p-4 space-y-4 animate-fade-in-up">
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <h4 className="text-sm font-mono font-bold text-text">Crop Image</h4>
            <button 
              type="button"
              onClick={() => setFile(null)}
              className="text-text-muted hover:text-text text-sm"
              disabled={uploading}
            >
              Cancel
            </button>
          </div>
          
          <div className="flex justify-center bg-bg p-4 border border-border/50">
            <AvatarEditor
              ref={editorRef}
              image={file}
              width={200}
              height={200}
              border={20}
              borderRadius={100}
              color={[0, 0, 0, 0.7]} // RGBA
              scale={scale}
              rotate={0}
              crossOrigin="anonymous"
              className="max-w-full"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <span id="zoom-label" className="text-xs text-text-muted">Zoom</span>
            <input
              type="range"
              aria-labelledby="zoom-label"
              title="Zoom"
              min="1"
              max="3"
              step="0.05"
              value={scale}
              onChange={(e) => setScale(parseFloat(e.target.value))}
              className="flex-1 accent-accent"
              disabled={uploading}
            />
          </div>
          
          <div className="pt-2 border-t border-border flex justify-end">
            <button
              type="button"
              onClick={handleSave}
              disabled={uploading}
              className={`px-4 py-2 bg-accent text-bg font-mono text-sm font-bold transition-colors ${
                uploading ? "opacity-50 cursor-not-allowed" : "hover:bg-accent-hover"
              }`}
            >
              {uploading ? "Uploading..." : "Crop & Save"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
