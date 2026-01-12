import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export const TimelineNode = ({ node, position, isCurrent, onClick }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (isCurrent && meshRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.2;
      meshRef.current.scale.setScalar(scale);
    } else if (meshRef.current) {
      meshRef.current.scale.setScalar(1);
    }
  });

  const color =
    node.event === "ROOT" ? "#10b981" : isCurrent ? "#3b82f6" : "#6b7280";

  const isBranchPoint = node.children && node.children.length > 1;
  const emissive = isBranchPoint ? "#f97316" : "#000000";

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "default";
      }}
    >
      <sphereGeometry args={[0.3, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={isBranchPoint ? 0.3 : 0}
      />
    </mesh>
  );
};
