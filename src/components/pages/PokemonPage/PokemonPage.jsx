import { useState, useEffect } from "react";
import PokemonList from "../../pokemon/PokemonList/PokemonList";
import PokemonSearch from "../../pokemon/PokemonSearch/PokemonSearch";
import './PokemonPage.css';

function PokemonPage() {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("");

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
        const data = await res.json();

        // Fetch all data from urls
        const pokeInfo = await Promise.all(data.results.map(async (p) => {
            const pokemonRes = await fetch(p.url);
            const json = await pokemonRes.json();
            
            // Extract important data
            return {
              id: json.id,
              name: json.name,
              types: json.types,
              weight: json.weight,
              height: json.height,
              sprites: {
                front_default: json.sprites.front_default,
                other: {
                  "official-artwork": {
                    front_default: json.sprites.other["official-artwork"].front_default
                  }
                }
              }
            };
          })
        );
        setPokemons(pokeInfo);
        
      } catch(err) {
        console.error('Failed to load pokemons:', err.message);
      }
    };

    fetchPokemons();
  }, []);

//   console.log(pokemons)

  // Filter pokemons based on search and type
  const filtered = pokemons.filter(p => {
    // Check if name matches search
    const nameMatch = p.name.toLowerCase().includes(search.toLowerCase());
    
    // Check if type matches (if a type is selected)
    const typeMatch = selectedType === "" || 
      p.types.some(t => t.type.name === selectedType);
    
    return nameMatch && typeMatch;
  });

  return (
    <div className="content-container-wrapper">
      <PokemonSearch 
        pokemons={pokemons} 
        setSearch={setSearch} 
        setSelectedType={setSelectedType}
      />
      <div className="pokemon-content-wrapper">
        <PokemonList pokemons={filtered}/>
      </div>
    </div>
  );
}

export default PokemonPage;