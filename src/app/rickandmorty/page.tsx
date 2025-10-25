import { ApiResponse } from "@/types/rickandmorty";
import Image from "next/image";
import Link from "next/link";
import Search from "./components/Search";

async function getCharacters(searchParams: { [key: string]: string | string[] | undefined }): Promise<ApiResponse> {
  try {
    const baseUrl = 'https://rickandmortyapi.com/api/character';
    const validKeys = ['name', 'status', 'species', 'type', 'gender'];
    const query = new URLSearchParams();

    // Filtramos y procesamos solo los parámetros válidos que tengan valor
    for (const key of validKeys) {
      const value = await Promise.resolve(searchParams[key]);
      if (typeof value === 'string' && value.trim()) {
        query.append(key, value.toLowerCase());
      }
    }

    const queryString = query.toString();
    const url = queryString ? `${baseUrl}?${queryString}` : baseUrl;
    
    const response = await fetch(url, {
      next: {
        revalidate: 864000 // 10 días en segundos para mantener consistencia con otros endpoints
      }
    });

    if (!response.ok) {
      throw new Error(`Error al obtener personajes: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching characters:', error);
    throw new Error('No se pudieron cargar los personajes. Por favor, intenta de nuevo más tarde.');
  }
}

export default async function RickAndMortyPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
 
  const params = await searchParams;
  const data = await getCharacters(params);
  const characters = data.results;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-5xl font-bold mb-8 text-green-400 text-center">
          Rick and Morty Universe
        </h1>
        
        <Search />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {characters.map((character) => (
            <Link
              href={`/rickandmorty/${character.id}`}
              key={character.id}
              className="bg-gray-800 rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-green-400/20"
            >
              <div className="relative h-72">
                <Image
                  src={character.image}
                  alt={character.name}
                  fill
                  className="object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-3 text-green-400">{character.name}</h2>
                <div className="space-y-2">
                  <p className="text-gray-300 flex items-center">
                    <span className={`w-2 h-2 rounded-full mr-2 ${
                      character.status.toLowerCase() === 'alive' ? 'bg-green-400' :
                      character.status.toLowerCase() === 'dead' ? 'bg-red-500' :
                      'bg-gray-500'
                    }`}></span>
                    {character.status}
                  </p>
                  <p className="text-gray-300">{character.species}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}