import { useState } from "react";

function App() {
  const [num, setNum] = useState(0);

  function increase_num() {
    setNum(num + 1); // runs async
    // console.log(`Num now : ${num}`);
  }
  function decrease_num() {
    if (num >= 1) {
      setNum(num - 1); // runs async
      // console.log(`Num now : ${num}`);
    }
  }

  return (
    <main className="h-screen w-screen bg-gray-800 flex items-center justify-center px-4 font-roboto-sans overflow-hidden">
      <section className="w-full max-w-sm bg-gray-700 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-8">
        <h1 className="text-gray-300 text-sm font-semibold uppercase tracking-widest">
          Counter
        </h1>

        <p className="text-white font-bold text-7xl tabular-nums">{num}</p>

        <div className="flex items-center justify-center gap-4 w-full">
          <button
            type="button"
            className="flex-1 bg-red-500 hover:bg-red-600 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:text-gray-400 transition duration-200 ease-in-out text-white text-lg font-bold px-5 py-3 rounded-lg"
            onClick={decrease_num}
            disabled={num === 0}
          >
            &minus;
          </button>
          <button
            type="button"
            className="flex-1 bg-blue-500 hover:bg-blue-600 transition duration-200 ease-in-out text-white text-lg font-bold px-5 py-3 rounded-lg"
            onClick={increase_num}
          >
            &#43;
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;
