import { useEffect, useState } from "react";
import { pokemonAPIList } from "./RequiredAPI";

export default function ImageConnectionApi({ id }) {
  let pokemon = pokemonAPIList[id];
  const [img, setImg] = useState();

  useEffect(() => {
    if (!pokemon) {
      return;
    }

    async function fetchImage() {
      const cachedPokemon = localStorage.getItem(pokemon.cachedKey);

      if (cachedPokemon) {
        const data = JSON.parse(cachedPokemon);
        setImg(data.sprites.front_default);
        return;
      }

      try {
        const res = await fetch(pokemon.pokemonURL);

        if (!res.ok) {
          throw new Error("Could not fetch Pokémon");
        }

        const data = await res.json();

        localStorage.setItem(pokemon.cachedKey, JSON.stringify(data));
        setImg(data.sprites.front_default);
      } catch (error) {
        console.error(error);
      }
    }

    fetchImage();
  }, [pokemon]);

  return (
    <>
      <img src={img} alt={pokemon.cachedKey} />
      <div className="pokemonDivName">{pokemon.cachedKey}</div>
    </>
  );
}
