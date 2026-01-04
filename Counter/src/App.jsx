import { useState } from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import {
  increament,
  decreament,
  increamentByAmount,
  decreamentByAmount,
} from "./features/counterSlice";

function App() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
  const [num, setNum] = useState(0);

  return (
    <>
      <div className="w-screen h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white px-4">
        {/* Counter */}
        <h1 className="text-7xl font-extrabold mb-10 text-cyan-400 drop-shadow-lg">
          {count}
        </h1>

        {/* Controls */}
        <div className="flex flex-col gap-6 bg-gray-800/60 p-8 rounded-2xl shadow-2xl backdrop-blur-md">
          {/* Increment / Decrement */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => dispatch(increament())}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 active:scale-95 transition font-semibold rounded-xl shadow-md"
            >
              + Increment
            </button>

            <button
              onClick={() => dispatch(decreament())}
              className="px-6 py-3 bg-red-500 hover:bg-red-600 active:scale-95 transition font-semibold rounded-xl shadow-md"
            >
              − Decrement
            </button>
          </div>

          {/* Input */}
          <input
            type="number"
            value={num}
            onChange={(e) => setNum(Number(e.target.value))}
            className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 text-white text-center focus:outline-none focus:ring-2 focus:ring-cyan-500"
            placeholder="Enter number"
          />

          {/* Increment / Decrement By Amount */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => dispatch(increamentByAmount(num))}
              className="px-5 py-3 bg-blue-500 hover:bg-blue-600 active:scale-95 transition font-semibold rounded-xl shadow-md"
            >
              + Add {num}
            </button>

            <button
              onClick={() => dispatch(decreamentByAmount(num))}
              className="px-5 py-3 bg-orange-500 hover:bg-orange-600 active:scale-95 transition font-semibold rounded-xl shadow-md"
            >
              − Subtract {num}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
