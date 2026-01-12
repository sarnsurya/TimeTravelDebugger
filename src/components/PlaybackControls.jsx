export const PlaybackControls = ({ playback }) => {
  const {
    play,
    pause,
    setSpeed,
    isPlaying,
    speed,
    canPlay,
    isAtBranchPoint,
    isAtEnd,
  } = playback;

  const handlePlayPause = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const handleSpeedChange = (e) => {
    setSpeed(parseInt(e.target.value));
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        Timeline Playback
      </h2>

      <div className="space-y-4">
        <div className="flex gap-3">
          <button
            onClick={handlePlayPause}
            disabled={!canPlay && !isPlaying}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
              isPlaying
                ? "bg-yellow-500 hover:bg-yellow-600 text-white"
                : canPlay
                ? "bg-green-500 hover:bg-green-600 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            {isPlaying ? (
              <>
                <span className="text-xl">⏸</span>
                <span>Pause</span>
              </>
            ) : (
              <>
                <span className="text-xl">▶</span>
                <span>Play</span>
              </>
            )}
          </button>

          <select
            value={speed}
            onChange={handleSpeedChange}
            className="px-4 py-3 rounded-lg border-2 border-gray-300 font-semibold text-gray-700 hover:border-indigo-500 focus:border-indigo-500 focus:outline-none transition-colors"
          >
            <option value={1}>1x</option>
            <option value={5}>5x</option>
            <option value={10}>10x</option>
          </select>
        </div>

        <div className="space-y-2">
          {isPlaying && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-800 font-semibold text-sm">
                Playing at {speed}x speed
              </span>
            </div>
          )}

          {!isPlaying && !isAtEnd && !isAtBranchPoint && canPlay && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
              <span className="text-gray-600 font-semibold text-sm">
                Paused
              </span>
            </div>
          )}

          {isAtBranchPoint && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">🔀</span>
                <span className="text-orange-800 font-bold text-sm">
                  Branch Point
                </span>
              </div>
              <p className="text-orange-700 text-xs">
                Multiple paths ahead. Navigate manually to choose a branch, then
                resume playback.
              </p>
            </div>
          )}

          {isAtEnd && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">🏁</span>
                <span className="text-blue-800 font-bold text-sm">
                  End of Timeline
                </span>
              </div>
              <p className="text-blue-700 text-xs">
                Reached the end of the current branch.
              </p>
            </div>
          )}
        </div>

        <div className="text-xs text-gray-500 bg-gray-50 rounded-lg p-3">
          <p className="font-semibold mb-1">How it works:</p>
          <ul className="space-y-1 ml-4 list-disc">
            <li>Playback follows the current branch only</li>
            <li>Automatically stops at branch points</li>
            <li>Manual navigation works during pause</li>
            <li>Speed: 1x = 1s, 5x = 200ms, 10x = 100ms per step</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
