import { useState } from "react";

function ProfessorSearch({
    prueferListe,
    prueferQuery,
    setPrueferQuery,
    setSelectedPruefer,
    setBeschreibung,
    isMhbModule,
    isLocked
}) {

    const [showSuggestions, setShowSuggestions] = useState(false);

    const filtered = prueferListe.filter(p =>
        p.name.toLowerCase()
            .includes(prueferQuery.toLowerCase())
    );

    return (
        <div className="module-search-box">

            <input
                value={prueferQuery}
                onChange={(e) => {
                    const value = e.target.value;

                    setPrueferQuery(value);

                    setBeschreibung(prev => ({
                        ...prev,
                        pruefer: value
                    }));
                }}
                onFocus={() => {
                        setShowSuggestions(true);
                }}
                placeholder="Prüfer suchen"
            />

            {showSuggestions && filtered.length > 0 && (

                <div className="module-list">

                    {filtered.slice(0,10).map(p => (

                        <button
                            key={p.email}
                            type="button"
                            className="module-list-item"

                            onClick={() => {
                                setSelectedPruefer(p);

                                setPrueferQuery(p.name);

                                setBeschreibung(prev => ({
                                    ...prev,
                                    pruefer: p.name
                                }));

                                setShowSuggestions(false);
                            }}
                        >

                            {p.name}

                        </button>

                    ))}

                </div>

            )}

        </div>
    );
}

export default ProfessorSearch;