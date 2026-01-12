import { useMemo } from "react";
import { LayoutEngine } from "../core";

export const TimelineTree = ({ timeline, currentNode, jumpToNode }) => {
  const layoutEngine = useMemo(
    () =>
      new LayoutEngine({
        nodeWidth: 80,
        nodeHeight: 80,
        horizontalSpacing: 40,
        verticalSpacing: 100,
      }),
    []
  );

  const layout = useMemo(() => {
    const result = layoutEngine.calculateLayout(timeline);

    layoutEngine.cleanup(timeline);

    return result;
  }, [timeline, currentNode, layoutEngine]);

  const { positions, width, height } = layout;

  const edges = useMemo(() => {
    const edgeList = [];

    positions.forEach(({ node, x, y }) => {
      node.children.forEach((child) => {
        const childPos = positions.get(child.id);
        if (childPos) {
          edgeList.push({
            x1: x,
            y1: y,
            x2: childPos.x,
            y2: childPos.y,
          });
        }
      });
    });

    return edgeList;
  }, [positions, currentNode]);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Timeline Tree</h2>

      <div className="overflow-auto max-h-[500px] border-2 border-gray-200 rounded-lg">
        <svg
          width={Math.max(width, 600)}
          height={Math.max(height, 200)}
          className="bg-gray-50"
        >
          {edges.map((edge, i) => (
            <line
              key={i}
              x1={edge.x1}
              y1={edge.y1}
              x2={edge.x2}
              y2={edge.y2}
              stroke="#CBD5E0"
              strokeWidth="2"
            />
          ))}

          {Array.from(positions.values()).map(({ node, x, y }) => {
            const isCurrent = node.id === currentNode.id;
            const isRoot = node.event === null;
            const hasBranches = node.children.length > 1;

            return (
              <g key={node.id}>
                <circle
                  cx={x}
                  cy={y}
                  r={20}
                  fill={isCurrent ? "#3B82F6" : isRoot ? "#10B981" : "#6B7280"}
                  stroke={hasBranches ? "#F59E0B" : "none"}
                  strokeWidth={hasBranches ? 3 : 0}
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => jumpToNode(node.id)}
                />

                {node.event && (
                  <text
                    x={x}
                    y={y - 30}
                    textAnchor="middle"
                    className="text-xs font-semibold fill-gray-700 pointer-events-none"
                  >
                    {node.event.type}
                  </text>
                )}

                {isRoot && (
                  <text
                    x={x}
                    y={y - 30}
                    textAnchor="middle"
                    className="text-xs font-semibold fill-green-700 pointer-events-none"
                  >
                    ROOT
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 flex gap-4 text-xs text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-500"></div>
          <span>Root</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-gray-500"></div>
          <span>Event</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-blue-500"></div>
          <span>Current</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-gray-500 border-2 border-orange-500"></div>
          <span>Branch Point</span>
        </div>
      </div>
    </div>
  );
};
