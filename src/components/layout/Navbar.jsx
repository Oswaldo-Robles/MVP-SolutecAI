import { Link } from "react-router-dom"

function NavBar() {
  return (


    <nav className="flex justify-between items-center px-8 py-4 bg-slate-50 shadow-sm">

      {/* Logo */}
      <Link to="/" className="text-xl font-bold text-slate-700">
        Solutec-IA
      </Link>


      <div className="flex gap-8">
        <Link to="/" className="text-slate-600 hover:text-slate-900">Inicio</Link>
        <Link to="/about-us" className="text-slate-600 hover:text-slate-900">Nosotros</Link>
        <Link to="/pricing" className="text-slate-600 hover:text-slate-900">Planes</Link>
        <Link to="/product" className="text-slate-600 hover:text-slate-900">Productos</Link>
        <Link to="/contact" className="text-slate-600 hover:text-slate-900">Contáctanos</Link>
      </div>


      <div className="flex items-center gap-4">
        <button className="px-3 py-1 border border-slate-300 rounded-full text-sm">
          ES
        </button>
        <button className="p-2 rounded-full border border-slate-300">
          🌙
        </button>
        <Link to="/login" className="bg-teal-600 text-white px-5 py-2 rounded-full hover:bg-teal-700">
          Iniciar Sesión
        </Link>
      </div>

    </nav>
  )
}

export default NavBar