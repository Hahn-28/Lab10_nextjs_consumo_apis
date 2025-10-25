import Link from 'next/link'
import { IoHome, IoPlanet, IoSearch } from 'react-icons/io5'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-8 text-center border border-blue-500">
        
        {/* Icono animado */}
        <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <IoPlanet className="text-white text-4xl" />
        </div>

        {/* Número 404 con estilo */}
        <div className="text-8xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
          404
        </div>

        {/* Título */}
        <h1 className="text-2xl font-bold text-white mb-3">
          Pokémon No Encontrado
        </h1>
        
        {/* Mensaje */}
        <p className="text-gray-300 mb-6 leading-relaxed">
          ¡Oops! Parece que este Pokémon ha usado Teletransporte 
          y no podemos localizarlo en la Pokédex.
        </p>

        {/* Ilustración o mensaje adicional */}
        <div className="bg-gray-700 rounded-lg p-4 mb-6 border border-gray-600">
          <div className="flex items-center justify-center gap-2 text-yellow-400 mb-2">
            <IoSearch className="text-lg" />
            <span className="text-sm font-medium">Consejo del Profesor Oak:</span>
          </div>
          <p className="text-gray-400 text-sm">
            Verifica que la URL sea correcta o regresa al inicio para continuar tu aventura.
          </p>
        </div>

        {/* Botón de acción */}
        <Link
          href="/pokemon"
          className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          <IoHome className="text-xl" />
          Volver al Centro Pokémon
        </Link>

        {/* Enlace adicional */}
        <div className="mt-6">
          <Link 
            href="/pokemon?search="
            className="text-blue-400 hover:text-blue-300 text-sm transition-colors duration-200"
          >
            ¿Buscar un Pokémon específico?
          </Link>
        </div>
      </div>
    </div>
  )
}