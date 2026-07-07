import { useState } from "react";

function useFavoriten(startFavoriten = []) {
  const [favoritenIds, setFavoritenIds] = useState(() => {
    const gespeicherteFavoriten =
      localStorage.getItem("favoritenIds");

    if (gespeicherteFavoriten) {
      return JSON.parse(gespeicherteFavoriten);
    }

    return startFavoriten;
  });

  function favoritWechseln(modulId) {
    setFavoritenIds((vorherigeFavoriten) => {
      let neueFavoriten;

      if (vorherigeFavoriten.includes(modulId)) {
        neueFavoriten = vorherigeFavoriten.filter(
          (id) => id !== modulId
        );
      } else {
        neueFavoriten = [
          ...vorherigeFavoriten,
          modulId,
        ];
      }

      localStorage.setItem(
        "favoritenIds",
        JSON.stringify(neueFavoriten)
      );

      return neueFavoriten;
    });
  }

  function istFavorit(modulId) {
    return favoritenIds.includes(modulId);
  }

  return {
    favoritenIds,
    favoritWechseln,
    istFavorit,
  };
}

export default useFavoriten;