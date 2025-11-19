import PokemonCard from "../PokemonCard/PokemonCard";

function PokemonList({ pokemons }) {
  return (
    <div className="pokemon-card-container">
      {pokemons.map((p) => (
        <PokemonCard key={p.id} pokemon={p} />
      ))}
    </div>
  );
}

export default PokemonList;