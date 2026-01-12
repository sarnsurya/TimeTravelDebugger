import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import { TimelineGraph } from "./TimelineGraph";

export const Timeline3D = ({ timeline, currentNode, jumpToNode }) => {
  return (
    <div className="w-full h-[600px] bg-gray-900 rounded-lg overflow-hidden">
      <Canvas
        camera={{
          position: [10, 8, 10],
          fov: 50,
        }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />

        <Grid
          args={[20, 20]}
          cellSize={1}
          cellColor="#444444"
          sectionSize={5}
          sectionColor="#666666"
          fadeDistance={30}
          fadeStrength={1}
          position={[0, -0.5, 0]}
        />

        <TimelineGraph
          timeline={timeline}
          currentNode={currentNode}
          onNodeClick={jumpToNode}
        />

        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          minDistance={5}
          maxDistance={50}
        />
      </Canvas>
    </div>
  );
};
