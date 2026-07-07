import {createContext, useState, useEffect, useContext} from "react";

const AngeboteContext = createContext();

export const useAngeboteContext = () => useContext(AngeboteContext)

export const AngeboteProvider = ({children}) => {
    const [favoriten, setFavoriten] = useState([]);

    useEffect(() => {
        const storedFavs = localStorage.getItem("favoriten");

        if (storedFavs) setFavoriten(JSON.parse(storedFavs))

    }, [])

    useEffect(() => {
        localStorage.setItem("favoriten", JSON.stringify(favoriten))
    }, [favoriten])

    const addToFavoriten = (angebot) => {
        setFavoriten(prev => [...prev, angebot])
    }

    const removeFromFavoriten = (angebotId) => {
        setFavoriten(prev => prev.filter(angebot => angebot.id !== angebotId))
    }

    const isFavorit = (angebotId) => {
        return favoriten.some(angebot => angebot.id === angebotId)
    }

    const value = {
        favoriten,
        addToFavoriten,
        removeFromFavoriten,
        isFavorit
    }

    return <AngeboteContext.Provider value={value}>   
        {children}
    </AngeboteContext.Provider> 
}