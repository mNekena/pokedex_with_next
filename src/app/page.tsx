type Pokemon = {
  name: string;
  url: string;
};

export default async function Home() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
  const data: { results: Pokemon[] } = await res.json();
  return (
    <main className="container">
      <div className="header">
        <div className="title">
          <h1>POKEDEX -</h1>
          <p>The first 100 Pokémons</p>
        </div>
      </div>
      <div className="grid">
        {data.results.map((pokemon) => {
          const id = pokemon.url.split("/").filter(Boolean).pop();
          return (
            <div key={id} className="card">
              <p>#{String(id).padStart(3, "0")}</p>
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                alt={pokemon.name}
              />
              <p className="name">{pokemon.name}</p>
            </div>
          );
        })}
      </div>
    </main>
  );
}