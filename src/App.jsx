import { useState } from "react";
import Spinner from "react-bootstrap/Spinner";
import MyInput from "./components/myInput/MyInput";
import MyCard from "./components/myCard/MyCard";

const App = () => {
    const [country, setCountry] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [countries, setCountries] = useState([]);
    const [error, setError] = useState("");

    const getCountries = async () => {
        setIsLoading(true);

        try {
            const response = await fetch(
                `https://restcountries.com/v3.1/name/${country}`,
            );

            const data = await response.json();

            setCountries(data);
            setError("");
        } catch (error) {
            console.log(error);
            setError("Errore durante il caricamento dei Paesi");
        } finally {
            setIsLoading(false);
        }
    };

    console.log(countries);
    return (
        <div>
            <MyInput
                country={country}
                setCountry={setCountry}
                getCountries={getCountries}
            />

            {isLoading && (
                <div className="d-flex justify-content-center mt-5">
                    <Spinner animation="border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </Spinner>
                </div>
            )}
            {!isLoading && !error && (
                <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
                    {countries.map((country) => (
                        <MyCard
                            key={country.cca2}
                            flag={country.flag}
                            capital={country.capital}
                            continent={country.continents}
                            coatOfArms={country.coatOfArms}
                            subregion={country.subregion}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default App;
