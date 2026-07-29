import { useEffect, useState } from "react";
const imageUrl = "https://pokeapi.co/api/v2/pokemon/";
const cachedKey = "pokemon-ditto";

export default function ImageConnectionApi() {
  const [img, setImg] = useState();

  useEffect(() => {
    async function fetchImage() {
      const cachedPokemon = localStorage.getItem(cachedKey);

      if (cachedPokemon) {
        const data = JSON.parse(cachedPokemon);
        setImg(data.sprites.front_default);
        return;
      }

      try {
        const res = await fetch(imageUrl + "ditto");

        if (!res.ok) {
          throw new Error("Could not fetch Pokémon");
        }

        const data = await res.json();

        setImg(data.sprites.front_default);
        localStorage.setItem(cachedKey, JSON.stringify(data));
      } catch (error) {
        console.error(error);
      }
    }

    fetchImage();
  }, []);

  return (
    <>
      <img src={img} alt="ditto" />
    </>
  );
}
