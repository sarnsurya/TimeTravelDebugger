import { useMemo } from "react";
import { TimelineNode } from "./TimelineNode";
import { TimelineEdge } from "./TimelineEdge";

export const TimelineGraph = ({ timeline, currentNode, onNodeClick }) => {
  const positions = useMemo(() => {
    return calculate3DPositions(timeline);
  }, [timeline]);

  const { nodes, edges } = useMemo(() => {
    const nodes = [];
    const edges = [];

    const traverse = (node) => {
      nodes.push(node);
      node.children.forEach((child) => {
        edges.push({ from: node, to: child });
        traverse(child);
      });
    };

    traverse(timeline);
    return { nodes, edges };
  }, [timeline]);

  return (
    <group>
      {edges.map(({ from, to }, i) => (
        <TimelineEdge
          key={`edge-${i}`}
          start={positions.get(from.id)}
          end={positions.get(to.id)}
        />
      ))}

      {nodes.map((node) => (
        <TimelineNode
          key={node.id}
          node={node}
          position={positions.get(node.id)}
          isCurrent={node.id === currentNode.id}
          onClick={() => onNodeClick(node.id)}
        />
      ))}
    </group>
  );
};

function calculate3DPositions(rootNode) {
  const positions = new Map();
  const branchCounters = new Map();

  const traverse = (node, depth = 0) => {
    const x = depth * 3;

    if (!branchCounters.has(depth)) {
      branchCounters.set(depth, 0);
    }
    const branchIndex = branchCounters.get(depth);
    const y = branchIndex * 2;
    branchCounters.set(depth, branchIndex + 1);

    const z = 0;

    positions.set(node.id, [x, y, z]);

    node.children.forEach((child) => traverse(child, depth + 1));
  };

  traverse(rootNode);
  return positions;
}
