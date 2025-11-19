function PokemonCard({ pokemon }) {
  return (
    <div className="pokemon-card">
      <img 
        src={pokemon.sprites?.other["official-artwork"].front_default} 
        alt={pokemon.name}
      />
      <h3>#{pokemon.id} {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h3>
      <p></p>
      <div className="pokemon-types">
        {pokemon.types.map((type, index) => (
            <h4 key={index}>
              {type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)}
            </h4>
        ))}
      </div>
        <div className="pokemon-stats">
          <p><strong>Weight:</strong> {pokemon.weight}</p>
          <p><strong>Height:</strong> {pokemon.height}</p>
        </div>
    </div>
  );
}

export default PokemonCard;