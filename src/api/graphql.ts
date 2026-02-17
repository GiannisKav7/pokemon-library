const GRAPHQL_ENDPOINT = "https://graphql-pokemon2.vercel.app/";

export type PokemonByNameResponse = {
  pokemon: {
    id: string;
    name: string;
    image: string;
    evolutions: {
      id: string;
      name: string;
      image: string;
    };
  } | null;
};

export type Pokemon = {
  id: string;
  name: string;
  image: string;
  types: string[];
};

export async function fetchPokemonByName(
  name: string
): Promise<PokemonByNameResponse> {
  const query = `query ($name: String!){
    pokemon(name: $name){
        id
        name
        image
        evolutions{
          id
          name
          image
        }
    }    
  }`;
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables: { name },
    }),
  });

  const json = await response.json();
  return json.data;
}

export async function fetchPokemonsByNumber(first: number): Promise<Pokemon[]> {
  const query = `query ($first: Int!){
    pokemons(first: $first){
        id
        name
        image
        types
    }    
  }`;

  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query,
      variables: { first },
    }),
  });

  const json = await response.json();
  return json.data.pokemons as Pokemon[];
}
