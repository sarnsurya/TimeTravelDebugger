export const EventLogger = ({ allNodes, currentNode, jumpToNode }) => {
  const eventNodes = allNodes.filter((node) => node.event !== null);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Event Log</h2>

      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {eventNodes.length === 0 ? (
          <p className="text-gray-500 text-sm">
            No events yet. Try incrementing the counter!
          </p>
        ) : (
          eventNodes.map((node) => (
            <div
              key={node.id}
              onClick={() => jumpToNode(node.id)}
              className={`p-3 rounded-lg cursor-pointer transition-colors ${
                node.id === currentNode.id
                  ? "bg-blue-100 border-2 border-blue-500"
                  : "bg-gray-50 hover:bg-gray-100 border-2 border-transparent"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-semibold text-gray-800">
                    {node.event.type}
                  </span>
                  {node.event.payload !== undefined && (
                    <span className="text-gray-600 ml-2">
                      ({JSON.stringify(node.event.payload)})
                    </span>
                  )}
                </div>
                <span className="text-xs text-gray-500">
                  {new Date(node.timestamp).toLocaleTimeString()}
                </span>
              </div>

              <div className="text-xs text-gray-500 mt-1">
                ID: {node.id.slice(0, 8)}...
                {node.children.length > 1 && (
                  <span className="ml-2 text-orange-600 font-semibold">
                    (Branch: {node.children.length} children)
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
