import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Player({ playerRef }) {
  const velocityY = useRef(0);
  const isGrounded = useRef(true);

  const keys = useRef({
    w: false,
    a: false,
    s: false,
    d: false,
    shift: false,
    space: false,
  });

  useEffect(() => {
    const down = (e) => {
      const key = e.key.toLowerCase();

      if (key === " ") {
        keys.current.space = true;
        return;
      }

      if (key === "shift") {
        keys.current.shift = true;
        return;
      }

      if (keys.current[key] !== undefined) {
        keys.current[key] = true;
      }
    };

    const up = (e) => {
      const key = e.key.toLowerCase();

      if (key === " ") {
        keys.current.space = false;
        return;
      }

      if (key === "shift") {
        keys.current.shift = false;
        return;
      }

      if (keys.current[key] !== undefined) {
        keys.current[key] = false;
      }
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useFrame(() => {
    if (!playerRef.current) return;

    const speed = keys.current.shift ? 0.2 : 0.1;

    if (keys.current.w) {
      playerRef.current.position.z -= speed;
      playerRef.current.rotation.y = 0;
    }

    if (keys.current.s) {
      playerRef.current.position.z += speed;
      playerRef.current.rotation.y = Math.PI;
    }

    if (keys.current.a) {
      playerRef.current.position.x -= speed;
      playerRef.current.rotation.y = Math.PI / 2;
    }

    if (keys.current.d) {
      playerRef.current.position.x += speed;
      playerRef.current.rotation.y = -Math.PI / 2;
    }

    if (keys.current.space && isGrounded.current) {
      velocityY.current = 0.25;
      isGrounded.current = false;
    }

    velocityY.current -= 0.01;
    playerRef.current.position.y += velocityY.current;

    if (playerRef.current.position.y <= 1) {
      playerRef.current.position.y = 1;
      velocityY.current = 0;
      isGrounded.current = true;
    }
  });

  return (
    <mesh ref={playerRef} position={[0, 1, 0]}>
      <boxGeometry args={[1, 2, 1]} />
      <meshStandardMaterial color="red" />
    </mesh>
  );
}