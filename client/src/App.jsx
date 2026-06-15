import { Canvas } from "@react-three/fiber";
import { useRef, useEffect, useState } from "react";

import Player from "./game/Player";
import Ground from "./game/Ground";
import Camera from "./game/Camera";
import Enemy from "./game/Enemy";

import HUD from "./components/HUD";
import Crosshair from "./components/Crosshair";

export default function App() {
  const playerRef = useRef();

  const enemyRef1 = useRef();
  const enemyRef2 = useRef();
  const enemyRef3 = useRef();
  const enemyRef4 = useRef();
  const enemyRef5 = useRef();

  const [score, setScore] = useState(0);

  useEffect(() => {
    const shoot = () => {
      if (enemyRef1.current) enemyRef1.current.hit();
    };

    window.addEventListener("click", shoot);

    return () => {
      window.removeEventListener("click", shoot);
    };
  }, []);

  const handleKill = () => {
    console.log("ENEMY KILLED");
    setScore((prev) => prev + 1);
  };

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Canvas camera={{ position: [0, 6, 12], fov: 60 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 5]} intensity={2} />

        <Ground />

        <Player playerRef={playerRef} />

        <Enemy
          ref={enemyRef1}
          position={[5, 1, -5]}
          onKill={handleKill}
        />

        <Enemy
          ref={enemyRef2}
          position={[-5, 1, -5]}
          onKill={handleKill}
        />

        <Enemy
          ref={enemyRef3}
          position={[10, 1, -10]}
          onKill={handleKill}
        />

        <Enemy
          ref={enemyRef4}
          position={[-10, 1, -10]}
          onKill={handleKill}
        />

        <Enemy
          ref={enemyRef5}
          position={[0, 1, -15]}
          onKill={handleKill}
        />

        <Camera playerRef={playerRef} />
      </Canvas>

      <HUD score={score} />
      <Crosshair />
    </div>
  );
}