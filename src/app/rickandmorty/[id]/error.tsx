'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center">
      <div className="text-center space-y-6 p-8">
        <h2 className="text-3xl font-bold text-green-400">¡Oops! Algo salió mal</h2>
        <p className="text-gray-300 text-lg">
          {error.message || 'No pudimos cargar el personaje. Por favor, intenta de nuevo.'}
        </p>
        <div className="space-x-4">
          <button
            onClick={reset}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Intentar de nuevo
          </button>
          <Link
            href="/rickandmorty"
            className="inline-block bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Volver a la lista
          </Link>
        </div>
      </div>
    </div>
  );
}