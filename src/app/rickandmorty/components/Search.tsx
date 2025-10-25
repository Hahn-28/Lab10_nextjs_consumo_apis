'use client'

import { SearchParams, speciesList } from "@/types/rickandmorty";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Search() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [filters, setFilters] = useState<SearchParams>({
    name: searchParams.get('name') || '',
    status: searchParams.get('status') || '',
    species: searchParams.get('species') || '',
    type: searchParams.get('type') || '',
    gender: searchParams.get('gender') || ''
  });

  useEffect(() => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value && value.trim()) {
        params.set(key, value);
      }
    }
    
    const newSearch = params.toString();
    const url = `/rickandmorty${newSearch ? `?${newSearch}` : ''}`;
    router.push(url);
  }, [filters, router]);

  return (
    <div className="max-w-4xl mx-auto mb-12 space-y-6">
      <div className="relative">
        <input
          type="text"
          placeholder="Search characters..."
          className="w-full p-4 bg-gray-800 border-2 border-gray-700 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:border-green-400 transition-colors"
          value={filters.name}
          onChange={(e) => setFilters(prev => ({ ...prev, name: e.target.value }))}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <select
          className="w-full p-4 bg-gray-800 border-2 border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:border-green-400 transition-colors"
          value={filters.status}
          onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
        >
          <option value="">Any Status</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>

        <select
          className="w-full p-4 bg-gray-800 border-2 border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:border-green-400 transition-colors"
          value={filters.species}
          onChange={(e) => setFilters(prev => ({ ...prev, species: e.target.value }))}
        >
          <option value="">Any Species</option>
          {speciesList.map((species) => (
            <option key={species} value={species.toLowerCase()}>
              {species}
            </option>
          ))}
        </select>

        <select
          className="w-full p-4 bg-gray-800 border-2 border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:border-green-400 transition-colors"
          value={filters.type}
          onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
        >
          <option value="">Any Type</option>
          <option value="parasite">Parasite</option>
          <option value="human with antennae">Human with antennae</option>
          <option value="human with ants in his eyes">Human with ants in eyes</option>
          <option value="robot">Robot</option>
          <option value="hivemind">Hivemind</option>
          <option value="clone">Clone</option>
        </select>

        <select
          className="w-full p-4 bg-gray-800 border-2 border-gray-700 rounded-lg text-gray-100 focus:outline-none focus:border-green-400 transition-colors"
          value={filters.gender}
          onChange={(e) => setFilters(prev => ({ ...prev, gender: e.target.value }))}
        >
          <option value="">Any Gender</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
          <option value="genderless">Genderless</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>
    </div>
  );
}