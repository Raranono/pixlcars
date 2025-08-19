export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">Pixlcars</h1>
      <ul className="flex space-x-6 text-gray-600">
        <li><a href="#" className="hover:text-blue-600">Accueil</a></li>
        <li><a href="#" className="hover:text-blue-600">Voitures</a></li>
        <li><a href="#" className="hover:text-blue-600">À propos</a></li>
      </ul>
    </nav>
  )
}