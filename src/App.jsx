import { useState } from "react";
import randomColor from "./randomColor";

export default function App() {
  const [color, setColor] = useState("#0e0e0e");

  return (
    <>
      <div
        style={{ background: color }}
        className="w-full h-screen flex justify-center items-center"
      >
        <div className="flex justify-center items-center inset-x-0 px-2">
          <div className="flex justify-center items-center shadow-lg bg-white py-2 px-4 rounded-3xl gap-3">
            <button
              className="px-4 py-1 ml-2 text-black font-mono bg-gray-600 rounded-full shadow-lg"
              onClick={() => setColor(randomColor)}
            >
              click to change the background color
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
