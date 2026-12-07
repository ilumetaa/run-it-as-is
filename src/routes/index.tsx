import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import "../game/smashdown.css";
import "../game/pixel-menu.css";
import "../game/inventory.css";

const GameApp = lazy(() => import("../game/App"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SMASHDOWN - Voxel Demolition" },
      { name: "description", content: "SMASHDOWN - voxel demolition sandbox." },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap",
      },
    ],
  }),
  component: Index,
});

const blank = <div style={{ position: "fixed", inset: 0, background: "#0b0c11" }} />;

function Index() {
  return (
    <ClientOnly fallback={blank}>
      <Suspense fallback={blank}>
        <GameApp />
      </Suspense>
    </ClientOnly>
  );
}
