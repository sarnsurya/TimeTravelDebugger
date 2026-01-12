export const Counter = ({ state, dispatch }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Counter Example</h2>

      <div className="flex items-center justify-center gap-4 mb-6">
        <button
          onClick={() => dispatch({ type: "DECREMENT" })}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          -
        </button>

        <div className="text-6xl font-bold text-gray-800 min-w-[120px] text-center">
          {state.count}
        </div>

        <button
          onClick={() => dispatch({ type: "INCREMENT" })}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          +
        </button>
      </div>

      <p className="text-sm text-gray-600 text-center">
        Try incrementing/decrementing, then use time travel controls below!
      </p>
    </div>
  );
};
