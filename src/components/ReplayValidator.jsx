import { useState } from "react";
import { hasChanges } from "../core";

export const ReplayValidator = ({ validateCurrentNode, currentNode }) => {
  const [validationResult, setValidationResult] = useState(null);
  const [isValidating, setIsValidating] = useState(false);

  const handleValidate = () => {
    setIsValidating(true);

    setTimeout(() => {
      const result = validateCurrentNode();
      setValidationResult(result);
      setIsValidating(false);
    }, 100);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Replay Validator</h2>

      <p className="text-sm text-gray-600 mb-4">
        Validates that the stored state snapshot matches the state rebuilt by
        replaying events from root. This ensures event sourcing integrity.
      </p>

      <button
        onClick={handleValidate}
        disabled={isValidating}
        className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
          isValidating
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-indigo-500 hover:bg-indigo-600 text-white"
        }`}
      >
        {isValidating ? "Validating..." : "🔍 Validate Replay"}
      </button>

      {validationResult && (
        <div className="mt-4">
          {validationResult.valid ? (
            <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">✅</div>
                <div>
                  <h3 className="font-bold text-green-800 text-lg">PASS</h3>
                  <p className="text-green-700 text-sm">
                    State snapshot matches replayed state perfectly!
                  </p>
                </div>
              </div>
              <div className="mt-3 text-xs text-green-600">
                <p>
                  <strong>Node ID:</strong> {currentNode.id.slice(0, 16)}...
                </p>
                <p>
                  <strong>Validated:</strong> {new Date().toLocaleTimeString()}
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-3xl">❌</div>
                <div>
                  <h3 className="font-bold text-red-800 text-lg">FAIL</h3>
                  <p className="text-red-700 text-sm">
                    State mismatch detected! Stored state differs from replayed
                    state.
                  </p>
                </div>
              </div>

              {validationResult.differences &&
                hasChanges(validationResult.differences) && (
                  <div className="mt-4 space-y-3">
                    <h4 className="font-semibold text-red-800 text-sm">
                      Differences Found:
                    </h4>

                    {Object.keys(validationResult.differences.added).length >
                      0 && (
                      <div className="bg-green-100 border border-green-300 rounded p-3">
                        <p className="font-semibold text-green-800 text-xs mb-1">
                          + Added in Replayed State:
                        </p>
                        <div className="font-mono text-xs text-green-700">
                          {Object.entries(
                            validationResult.differences.added
                          ).map(([key, value]) => (
                            <div key={key}>
                              {key}: {JSON.stringify(value)}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {Object.keys(validationResult.differences.removed).length >
                      0 && (
                      <div className="bg-red-100 border border-red-300 rounded p-3">
                        <p className="font-semibold text-red-800 text-xs mb-1">
                          - Removed in Replayed State:
                        </p>
                        <div className="font-mono text-xs text-red-700">
                          {Object.entries(
                            validationResult.differences.removed
                          ).map(([key, value]) => (
                            <div key={key}>
                              {key}: {JSON.stringify(value)}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {Object.keys(validationResult.differences.changed).length >
                      0 && (
                      <div className="bg-yellow-100 border border-yellow-300 rounded p-3">
                        <p className="font-semibold text-yellow-800 text-xs mb-2">
                          ~ Changed Values:
                        </p>
                        <div className="font-mono text-xs space-y-2">
                          {Object.entries(
                            validationResult.differences.changed
                          ).map(([key, { from, to }]) => (
                            <div key={key}>
                              <div className="font-semibold text-yellow-800">
                                {key}:
                              </div>
                              <div className="pl-3">
                                <div className="text-red-700">
                                  Stored: {JSON.stringify(from)}
                                </div>
                                <div className="text-green-700">
                                  Replayed: {JSON.stringify(to)}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
            </div>
          )}
        </div>
      )}

      <div className="mt-4 text-xs text-gray-500">
        <p>
          <strong>How it works:</strong> The validator rebuilds state by
          replaying all events from root to the current node, then compares it
          with the stored state snapshot.
        </p>
      </div>
    </div>
  );
};
