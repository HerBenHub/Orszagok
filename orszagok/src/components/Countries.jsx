const Orszagok = ({ name, currencies, capital, borders }) => {

    const magyarNev =
        name?.nativeName?.hun?.common || name?.common || "Nincs adat";

    const currencyList = currencies
        ? Object.values(currencies).map(c => `${c.name} (${c.symbol})`)
        : [];

    return (
        <div className="country-card">
            <h2>{magyarNev}</h2>

            <p>
                <strong>Főváros: </strong> {capital?.[0] || "Nem ismert"}
            </p>

            <p>
                <strong>Valuta: </strong> 
                {currencyList.length > 0 ? currencyList.join(", ") : "Nincs adat"}
            </p>

            <p>
                <strong>Határos országok:</strong>{" "}
                {borders?.length > 0 ? borders.join(", ") : "Nincs"}
            </p>
        </div>
    );
};

export default Orszagok;
