"use client";

import { useUsage } from "@/context/UsageContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function useAdmin(requireAdmin = true) {
  const { profile, loading } = useUsage();
  const router = useRouter();

  const isAdmin = profile?.is_admin === true;

  useEffect(() => {
    if (!loading && requireAdmin && !isAdmin) {
      router.push("/");
    }
  }, [isAdmin, loading, requireAdmin, router]);

  return { isAdmin, loading };
}
