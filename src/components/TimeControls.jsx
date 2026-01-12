export const TimeControls = ({
  goBack,
  goForward,
  canGoBack,
  canGoForward,
  currentNode,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        Time Travel Controls
      </h2>

      <div className="flex gap-3 mb-4">
        <button
          onClick={goBack}
          disabled={!canGoBack}
          className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-colors ${
            canGoBack
              ? "bg-blue-500 hover:bg-blue-600 text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          ← Step Back
        </button>

        <button
          onClick={goForward}
          disabled={!canGoForward}
          className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-colors ${
            canGoForward
              ? "bg-blue-500 hover:bg-blue-600 text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Step Forward →
        </button>
      </div>

      <div className="text-sm text-gray-600">
        <p>
          <strong>Current Node:</strong> {currentNode.id.slice(0, 8)}...
        </p>
        <p>
          <strong>Timestamp:</strong>{" "}
          {new Date(currentNode.timestamp).toLocaleTimeString()}
        </p>
        {currentNode.event && (
          <p>
            <strong>Event:</strong> {currentNode.event.type}
          </p>
        )}
      </div>
    </div>
  );
};
