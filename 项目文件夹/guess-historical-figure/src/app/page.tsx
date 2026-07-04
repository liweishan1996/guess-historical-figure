"use client";

import { useUserStore } from "@/stores/gameStore";
import EntryModal from "@/components/EntryModal";
import GameLobby from "@/components/GameLobby";
import HydrangeaBackground from "@/components/HydrangeaBackground";

export default function Home() {
  const isOnboarded = useUserStore((state) => state.isOnboarded);

  return (
    <>
      <HydrangeaBackground />
      {!isOnboarded ? <EntryModal /> : <GameLobby />}
    </>
  );
}
