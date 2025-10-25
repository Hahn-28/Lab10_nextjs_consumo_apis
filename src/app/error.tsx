'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { IoFlash, IoHome, IoRefresh } from 'react-icons/io5'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    console.error(error)
    setIsVisible(true)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-purple-900 flex items-center justify-center p-4">
      <div className={`bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-8 text-center border border-purple-500 transform transition-all duration-500 ${
        isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        
        {/* Icono animado */}
        <div className="w-24 h-24 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
          <IoFlash className="text-white text-4xl" />
        </div>

        {/* Título con gradiente */}
        <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent mb-3">
          Error Crítico
        </h1>
        
        {/* Mensaje */}
        <p className="text-gray-300 mb-6 leading-relaxed">
          El sistema ha encontrado un problema inesperado. 
          Esto puede ser temporal - intenta recargar la página.
        </p>

        {/* Detalles del error (colapsable) */}
        <details className="mb-6 text-left">
          <summary className="text-purple-400 cursor-pointer hover:text-purple-300 text-sm font-medium">
            Ver detalles técnicos
          </summary>
          <div className="mt-2 p-3 bg-gray-700 rounded-lg">
            <p className="text-xs text-gray-400 font-mono break-all">
              {error.message || 'Error desconocido'}
            </p>
            {error.digest && (
              <p className="text-xs text-gray-500 mt-2">
                ID: {error.digest}
              </p>
            )}
          </div>
        </details>

        {/* Botones */}
        <div className="flex flex-col gap-3">
          <button
            onClick={reset}
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <IoRefresh className="text-xl" />
            Reintentar Conexión
          </button>
          
          <Link
            href="/pokemon"
            className="flex items-center justify-center gap-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 border border-gray-600"
          >
            <IoHome className="text-xl" />
            Ir al Inicio
          </Link>
        </div>
      </div>
    </div>
  )
}