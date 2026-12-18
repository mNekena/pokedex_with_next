"use client";
import { useState } from "react";
import Link from "next/link";

type Pokemon = {
    name: string;
    id: string;
};

export default function PokemonList({ pokemons }: { pokemons: Pokemon[] }) {
    const [search, setSearch] = useState("");
    const query = search.startsWith("#") ? search.slice(1) : search;
    const filtered = pokemons.filter((p) =>
        p.name.includes(search.toLowerCase()) || p.id.padStart(3, "0").includes(query)
    );

    return (
        <>
            <input
                type="search"
                className="search"
                placeholder="Search a pokemon..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <div className="grid">
                {filtered.map((p) => (
                    <Link key={p.id} href={`/pokemon/${p.id}`} className="card">
                        <span className="number">#{p.id.padStart(3, "0")}</span>
                        <img
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`}
                            alt={p.name}
                        />
                        <p className="name">{p.name}</p>
                    </Link>
                ))}
            </div>
        </>
    );
}

