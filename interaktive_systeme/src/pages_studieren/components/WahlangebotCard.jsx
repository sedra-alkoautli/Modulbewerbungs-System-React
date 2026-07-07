import './WahlangebotCard.css';
import { useAngeboteContext } from "../contexts/angeboteContexts";


function WahlangebotCard({ angebot }) {
    const { addToFavoriten, removeFromFavoriten, isFavorit } = useAngeboteContext();
    const favorit = isFavorit(angebot.id);

    function onFavoriteClick(e) {
        e.preventDefault()
        if (favorit) {
            removeFromFavoriten(angebot.id)
        } else {
            addToFavoriten(angebot)
        }
    }


    return <div className="angebot-card">
        <div className="angebot-poster">
            <img src={angebot.url}/>
            <div className="angebot-overlay">
                <button className={`favorite-btn ${favorit ? "active" : ""}`} onClick={onFavoriteClick}>
                    ♥
                </button>
            </div>
        </div>
        <div className="angebot-info">
            <h3>{angebot.name}</h3>
            <p>{angebot.dozent}</p>
            <p>{angebot.beschreibung}</p>
            <p><b>Termine:</b>{angebot.termine}</p>
            <p><b>Ort:</b>{angebot.ort}</p>
        </div>
    </div>
}

export default WahlangebotCard;