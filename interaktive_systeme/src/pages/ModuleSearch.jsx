import { useState } from "react";
import "./ModuleSearch.css";

    function ModuleSearch({
        mhbModules,
        moduleQuery,
        setModuleQuery,
        selectedModule,
        setSelectedModule
    }) {

    const filteredModules = mhbModules.filter(modul =>
        modul.module.nameGerman
            .toLowerCase()
            .includes(moduleQuery.toLowerCase())
    );

    const [showSuggestions, setShowSuggestions] = useState(false);

    return (

        <div className="module-search-box">
            <label>Modul suchen</label>
            <input
                type="text"
                value={moduleQuery}
                onChange={(e) => {
                    setModuleQuery(e.target.value);
                    setSelectedModule(null);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Modulnamen eingeben"
            />

            {showSuggestions && moduleQuery && filteredModules.length > 0 && (
                <div className="module-list">
                    {filteredModules.slice(0,10).map(modul => (
                        <button
                            key={modul.id}
                            type="button"
                            className="module-list-item"
                            onClick={() => {
                                setSelectedModule(modul);
                                setModuleQuery(modul.module.nameGerman);
                                setShowSuggestions(false);
                            }}
                            onFocus={() => setShowSuggestions(true)}
                        >
                            {modul.module.nameGerman}
                        </button>
                    ))}
                </div>
            )}
        </div>
        
    );
}

export default ModuleSearch;