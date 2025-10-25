import { ApiResponse, Character } from "@/types/rickandmorty";
import Image from "next/image";
import Link from "next/link";

async function getAllCharacters(): Promise<ApiResponse> {
  const res = await fetch("https://rickandmortyapi.com/api/character");
  if (!res.ok) throw new Error('Failed to fetch characters');
  return res.json();
}

async function getCharacter(id: string): Promise<Character> {
  if (!id) throw new Error('ID is required');

  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { 
      revalidate: 864000 // 10 días
    }
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch character with ID ${id}`);
  }

  const data = await res.json();
  return data;
}

// Permitir parámetros dinámicos además de los estáticos
export const dynamicParams = true;

// Generar rutas estáticas para los primeros 20 personajes
export async function generateStaticParams() {
  try {
    const { results } = await getAllCharacters();
    // Pre-renderizar solo los primeros 20 personajes
    return results.slice(0, 20).map((character) => ({
      id: character.id.toString(),
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

// Configuración de la página para usar ISR
export const revalidate = 864000; // 10 días

interface PageProps {
  params: {
    id: string;
  };
}

export default async function CharacterPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 py-8">
      <div className="container mx-auto px-4">
        <Link 
          href="/rickandmorty" 
          className="text-green-400 hover:text-green-300 mb-8 inline-flex items-center transition-colors"
        >
          <span className="mr-2">←</span> Back to characters
        </Link>

        <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <div className="relative h-[400px]">
                <Image
                  src={character.image}
                  alt={character.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            
            <div className="p-8 md:w-1/2">
              <h1 className="text-4xl font-bold mb-6 text-green-400">{character.name}</h1>
              
              <div className="space-y-4">
                <div className="flex items-center mb-6">
                  <span className={`w-3 h-3 rounded-full mr-3 ${
                    character.status.toLowerCase() === 'alive' ? 'bg-green-400' :
                    character.status.toLowerCase() === 'dead' ? 'bg-red-500' :
                    'bg-gray-500'
                  }`}></span>
                  <span className="text-xl text-gray-300">{character.status}</span>
                </div>

                <DetailItem label="Species" value={character.species} />
                <DetailItem label="Type" value={character.type || "Unknown"} />
                <DetailItem label="Gender" value={character.gender} />
                <DetailItem label="Origin" value={character.origin.name} />
                <DetailItem label="Location" value={character.location.name} />
                <DetailItem label="Episodes" value={character.episode.length.toString()} />
                <DetailItem 
                  label="First Seen" 
                  value={new Date(character.created).toLocaleDateString()} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center">
      <span className="text-green-400 font-medium w-24">{label}:</span>
      <span className="text-gray-300">{value}</span>
    </div>
  );
}