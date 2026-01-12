import { useState } from "react";
import { hasChanges } from "../core";

export const StateInspector = ({ state, stateDiff }) => {
  const [activeTab, setActiveTab] = useState("state");

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">State Inspector</h2>

      <div className="flex gap-2 mb-4 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("state")}
          className={`px-4 py-2 font-semibold transition-colors ${
            activeTab === "state"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          Current State
        </button>
        <button
          onClick={() => setActiveTab("diff")}
          className={`px-4 py-2 font-semibold transition-colors ${
            activeTab === "diff"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          Diff from Parent
          {stateDiff && hasChanges(stateDiff) && (
            <span className="ml-2 px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded-full">
              {Object.keys(stateDiff.changed).length +
                Object.keys(stateDiff.added).length +
                Object.keys(stateDiff.removed).length}
            </span>
          )}
        </button>
      </div>

      {activeTab === "state" && (
        <div>
          <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-green-400 text-sm font-mono">
              {JSON.stringify(state, null, 2)}
            </pre>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            This state is computed by replaying events from the root. State
            objects are never mutated - only derived.
          </p>
        </div>
      )}

      {activeTab === "diff" && (
        <div>
          {!stateDiff ? (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
              <p className="text-blue-800 font-semibold">Root Node</p>
              <p className="text-blue-600 text-sm mt-1">
                This is the initial state. There is no parent node to compare
                with.
              </p>
            </div>
          ) : !hasChanges(stateDiff) ? (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
              <p className="text-gray-600">No changes from parent state</p>
            </div>
          ) : (
            <div className="space-y-4">
              {Object.keys(stateDiff.added).length > 0 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                    <span className="text-lg">+</span>
                    Added ({Object.keys(stateDiff.added).length})
                  </h3>
                  <div className="space-y-1">
                    {Object.entries(stateDiff.added).map(([key, value]) => (
                      <div
                        key={key}
                        className="font-mono text-sm text-green-700"
                      >
                        <span className="font-semibold">{key}:</span>{" "}
                        <span className="text-green-600">
                          {JSON.stringify(value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {Object.keys(stateDiff.removed).length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h3 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                    <span className="text-lg">-</span>
                    Removed ({Object.keys(stateDiff.removed).length})
                  </h3>
                  <div className="space-y-1">
                    {Object.entries(stateDiff.removed).map(([key, value]) => (
                      <div key={key} className="font-mono text-sm text-red-700">
                        <span className="font-semibold">{key}:</span>{" "}
                        <span className="text-red-600">
                          {JSON.stringify(value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {Object.keys(stateDiff.changed).length > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-semibold text-yellow-800 mb-2 flex items-center gap-2">
                    <span className="text-lg">~</span>
                    Changed ({Object.keys(stateDiff.changed).length})
                  </h3>
                  <div className="space-y-2">
                    {Object.entries(stateDiff.changed).map(
                      ([key, { from, to }]) => (
                        <div key={key} className="font-mono text-sm">
                          <div className="font-semibold text-yellow-800 mb-1">
                            {key}:
                          </div>
                          <div className="pl-4 space-y-1">
                            <div className="text-red-600">
                              <span className="text-red-800 font-semibold">
                                from:
                              </span>{" "}
                              {JSON.stringify(from)}
                            </div>
                            <div className="text-green-600">
                              <span className="text-green-800 font-semibold">
                                to:
                              </span>{" "}
                              {JSON.stringify(to)}
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {Object.keys(stateDiff.unchanged).length > 0 && (
                <details className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <summary className="font-semibold text-gray-600 cursor-pointer hover:text-gray-800">
                    Unchanged ({Object.keys(stateDiff.unchanged).length})
                  </summary>
                  <div className="mt-2 space-y-1">
                    {Object.entries(stateDiff.unchanged).map(([key, value]) => (
                      <div
                        key={key}
                        className="font-mono text-sm text-gray-600"
                      >
                        <span className="font-semibold">{key}:</span>{" "}
                        {JSON.stringify(value)}
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </div>
          )}

          <p className="text-xs text-gray-500 mt-4">
            Diff shows changes from parent node to current node. Colors:{" "}
            <span className="text-green-600 font-semibold">Added</span>,{" "}
            <span className="text-red-600 font-semibold">Removed</span>,{" "}
            <span className="text-yellow-600 font-semibold">Changed</span>
          </p>
        </div>
      )}
    </div>
  );
};
