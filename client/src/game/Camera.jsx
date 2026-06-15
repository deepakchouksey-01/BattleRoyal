import { useThree, useFrame } from "@react-three/fiber";

export default function Camera({ playerRef }) {
  const { camera } = useThree();

  useFrame(() => {
    if (!playerRef.current) return;

    const player = playerRef.current;

    camera.position.x += (player.position.x - camera.position.x) * 0.05;

    camera.position.y +=
      (player.position.y + 6 - camera.position.y) * 0.05;

    camera.position.z +=
      (player.position.z + 12 - camera.position.z) * 0.05;

    camera.lookAt(
      player.position.x,
      player.position.y + 1,
      player.position.z
    );
  });

  return null;
}