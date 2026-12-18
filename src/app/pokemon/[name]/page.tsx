import Link from "next/link";

type PokemonDetail = {
    name: string;
    id: number;
    height: number;
    weight: number;
    types: { type: { name: string } }[];
    sprites: { front_default: string };
};

export default async function PokemonPage({params,}: {params: Promise<{ name: string }>;}) {
    const { name } = await params;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const pokemon: PokemonDetail = await res.json();

    return (
        <main className="container detail">
            <Link href="/" className="back">← Back</Link>
            <h1>
                #{String(pokemon.id).padStart(3, "0")} {pokemon.name}
            </h1>
            <img src={pokemon.sprites.front_default} alt={pokemon.name} />
            <p>Types: {pokemon.types.map((t) => t.type.name).join(", ")}</p>
            <p>Height: {pokemon.height}</p>
            <p>Weight: {pokemon.weight}</p>
        </main>
    );
}