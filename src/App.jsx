import { useState } from "react";
import { useTimeDebugger } from "./hooks/useTimeDebugger";
import { Counter } from "./components/Counter";
import { TimeControls } from "./components/TimeControls";
import { EventLogger } from "./components/EventLogger";
import { StateInspector } from "./components/StateInspector";
import { TimelineTree } from "./components/TimelineTree";
import { Timeline3D } from "./components/three/Timeline3D";
import { ReplayValidator } from "./components/ReplayValidator";
import { PlaybackControls } from "./components/PlaybackControls";

function App() {
  const [is3DMode, setIs3DMode] = useState(false);

  const {
    state,
    currentNode,
    timeline,
    allNodes,
    stateDiff,
    dispatch,
    goBack,
    goForward,
    jumpToNode,
    validateCurrentNode,
    playback,
    canGoBack,
    canGoForward,
  } = useTimeDebugger();

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            ⏰ Time Travel Debugger
          </h1>
          <p className="text-gray-600">
            Event Sourcing with Immutable State & Branching Timelines
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <Counter state={state} dispatch={dispatch} />
            <TimeControls
              goBack={goBack}
              goForward={goForward}
              canGoBack={canGoBack}
              canGoForward={canGoForward}
              currentNode={currentNode}
            />
            <PlaybackControls playback={playback} />
            <StateInspector state={state} stateDiff={stateDiff} />
            <ReplayValidator
              validateCurrentNode={validateCurrentNode}
              currentNode={currentNode}
            />
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                  Timeline Visualization
                </h2>
                <button
                  onClick={() => setIs3DMode(!is3DMode)}
                  className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
                >
                  {is3DMode ? "📊 2D View" : "🎮 3D View"}
                </button>
              </div>

              {is3DMode ? (
                <Timeline3D
                  timeline={timeline}
                  currentNode={currentNode}
                  jumpToNode={jumpToNode}
                />
              ) : (
                <TimelineTree
                  timeline={timeline}
                  currentNode={currentNode}
                  jumpToNode={jumpToNode}
                />
              )}
            </div>
            <EventLogger
              allNodes={allNodes}
              currentNode={currentNode}
              jumpToNode={jumpToNode}
            />
          </div>
        </div>

        <footer className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="font-bold text-gray-800 mb-2">How It Works:</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>
              ✅ <strong>Immutable State:</strong> State is never mutated, only
              derived by replaying events
            </li>
            <li>
              ✅ <strong>Event Sourcing:</strong> All events are stored in an
              append-only tree structure
            </li>
            <li>
              ✅ <strong>Branching Timelines:</strong> Dispatching from past
              states creates new branches
            </li>
            <li>
              ✅ <strong>Pure Reducers:</strong> All state transitions are
              deterministic and testable
            </li>
            <li>
              ✅ <strong>Framework-Agnostic Core:</strong> Core logic has zero
              React dependencies
            </li>
          </ul>
        </footer>
      </div>
    </div>
  );
}

export default App;
