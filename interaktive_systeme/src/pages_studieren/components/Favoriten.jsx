import './Favoriten.css';
import { useAngeboteContext } from "../contexts/angeboteContexts";
import WahlangebotCard from "./WahlangebotCard";



function Favoriten() {
    const { favoriten } = useAngeboteContext();

    if(favoriten.length > 0) {
        return <div className="favorites-container">
            <h2>Gemerkte Wahlangebote:</h2>
            <div className="favorites-list">
                {favoriten.map((angebot) => (
                    <WahlangebotCard key={angebot.id} angebot={angebot} />
                ))}
            </div>
        </div>
    }

    return <div className="favorites-empty">
        <h2>Keine Favoriten</h2>
        <p>Füge Wahlangebote zu deinen Favoriten hinzu, um sie hier anzuzeigen.</p>
    </div>
}

export default Favoriten;