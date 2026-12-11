import Phaser from "phaser";
import { useEffect, useRef } from "react";
import { PlaceholderScene, type ScenePlayer } from "./scenes/PlaceholderScene";

export default function PhaserGame({ players }: { players: ScenePlayer[] }) {
  const parent = useRef<HTMLDivElement>(null);
  const game = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    game.current = new Phaser.Game({
      type: Phaser.AUTO,
      parent: parent.current!,
      backgroundColor: "#0E111B",
      scale: { mode: Phaser.Scale.RESIZE, width: "100%", height: "100%" },
      scene: [PlaceholderScene],
    });
    return () => {
      game.current?.destroy(true); // StrictMode-safe: no duplicate canvases
      game.current = null;
    };
  }, []);

  // React → Phaser: share the player list through the registry
  useEffect(() => {
    game.current?.registry.set("players", players);
  }, [players]);

  return <div ref={parent} className="h-full w-full" />;
}
