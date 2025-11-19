import './PokemonSearch.css';

function PokemonSearch({ pokemons, setSearch, setSelectedType }) {
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
  };

  // Extract all type names from all pokemons
  const allTypeNames = pokemons.flatMap(pokemon => 
    pokemon.types.map(typeInfo => typeInfo.type.name)
  );
  
  // Remove duplicates using Set
  const allTypes = [...new Set(allTypeNames)];

  // Sort types alphabetically
  const sortedTypes = allTypes.sort((a, b) => a.localeCompare(b));

  // When user selects a type
  const handleTypeChange = (e) => {
    const selectedType = e.target.value;
    setSelectedType(selectedType);
  };

  return (
    <aside>
      <div className="aside-container">
        <div className="input-container">
          <h2>Search Pokémon</h2>
          <input
            type="text"
            placeholder="Search Pokémon..."
            onChange={handleSearchChange}
          />
        </div>
        
        <div className="input-container">
          <h3>Filter by Type:</h3>
          <select onChange={handleTypeChange}>
            <option value="">All Types</option>
            {sortedTypes.map(type => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>
    </aside>
  );
}

export default PokemonSearch;