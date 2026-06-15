import { useState, useImperativeHandle, forwardRef } from "react";

const Enemy = forwardRef(({ onKill, position }, ref) => {
  const [health, setHealth] = useState(100);

  useImperativeHandle(ref, () => ({
    hit() {
      setHealth((prev) => {
        const newHealth = prev - 20;

        if (newHealth <= 0) {
          onKill();
          return 0;
        }

        return newHealth;
      });
    },
  }));

  if (health <= 0) {
    return null;
  }

  return (
    <mesh position={position}>
      <boxGeometry args={[1, 2, 1]} />
      <meshStandardMaterial color="blue" />
    </mesh>
  );
});

export default Enemy;