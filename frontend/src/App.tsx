import Navbar from "./components/Navbar"

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="flex items-center justify-center py-20">
        <h1 className="text-4xl font-bold text-blue-600">
          🚗 Bienvenue sur Pixlcars !
        </h1>
      </main>
    </div>
  )
}

export default App