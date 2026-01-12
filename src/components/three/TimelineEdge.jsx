import { Line } from "@react-three/drei";

export const TimelineEdge = ({ start, end }) => {
  return (
    <Line
      points={[start, end]}
      color="#9ca3af"
      lineWidth={2}
      transparent
      opacity={0.6}
    />
  );
};
