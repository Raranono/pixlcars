import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-900">
      {/* Header */}
      <h1 className="text-5xl font-bold mb-6 text-center">
        Bienvenue sur mon site 🚀
      </h1>

      {/* Carte */}
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md text-center">
        <p className="mb-6 text-lg">
          Ceci est une version <span className="font-semibold">100% Tailwind</span>.
        </p>

        {/* Compteur */}
        <div className="flex flex-col items-center gap-4">
          <p className="text-xl font-medium">Compteur : {count}</p>
          <div className="flex gap-4">
            <button
              onClick={() => setCount(count + 1)}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white font-medium shadow hover:bg-blue-700 transition"
            >
              +1
            </button>
            <button
              onClick={() => setCount(count - 1)}
              className="px-4 py-2 rounded-xl bg-red-600 text-white font-medium shadow hover:bg-red-700 transition"
            >
              -1
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-10 text-gray-500 text-sm">
        Fait avec ❤️ et Tailwind v4
      </footer>
    </div>
  );
}
