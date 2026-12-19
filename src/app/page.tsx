import PokemonList from "./PokemonList";

type Pokemon = {
  name: string;
  url: string;
};

export default async function Home() {
  'use cache';
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
  const data: { results: Pokemon[] } = await res.json();
  const pokemons = data.results.map((p) => ({
    name: p.name,
    id: p.url.split("/").filter(Boolean).pop() as string,
  }));

  return (
    <main className="container">
      <div className="title">
        <h1>POKEDEX - </h1>
        <p>The first 100 Pokémons</p>
      </div>
      <PokemonList pokemons={pokemons} />
    </main>
  );
}