import { fetchPokemonsByNumber, type Pokemon } from "../../api/graphql";
import { useState, useEffect } from "react";

export default function PokemonDashboard() {
  const [pokemons, setPokemons] = useState<Pokemon[]>();

  useEffect(() => {
    const loadPokemons = async () => {
      const data = await fetchPokemonsByNumber(20);
      setPokemons(data);
    };
    loadPokemons();
  }, []);

  return (
    <div className="mx-auto max-w-2xl p-4">
      <h1 className="mx-auto text-left">Pokemon Libary</h1>
      <div className="grid mx-auto grid max-w-4xl grid-cols-1 place-items-center sm:grid-cols-2 md:grid-cols-3">
        {pokemons?.map((pokemon) => (
          <div
            className="p-4 m-2  rounded-md border-[1px] border-amber-700 shadow-xl bg-amber-200 hover:bg-amber-100"
            key={pokemon.id}
          >
            <h2 className="text-center">{pokemon.name}</h2>
            <img
              src={pokemon.image}
              alt={pokemon.name}
              className="p-2 h-40 w-40 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
