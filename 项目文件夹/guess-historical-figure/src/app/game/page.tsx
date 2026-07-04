"use client";

import { useUserStore } from "@/stores/gameStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import QAPage from "@/components/QAPage";
import HydrangeaBackground from "@/components/HydrangeaBackground";

export default function Game() {
  const { isOnboarded } = useUserStore();
  const router = useRouter();

  useEffect(() => {
    if (!isOnboarded) {
      router.push("/");
    }
  }, [isOnboarded, router]);

  if (!isOnboarded) {
    return null;
  }

  return (
    <>
      <HydrangeaBackground />
      <QAPage />
    </>
  );
}
