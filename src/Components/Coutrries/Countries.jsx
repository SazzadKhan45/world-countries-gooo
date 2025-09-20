import { use, useState } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesDataLoad }) => {


    const [visitedCountries, setVisitedCountries] = useState([]);

    // Clicked handle function
    const handleVisitedCountries = (country) => {
        setVisitedCountries(country);

        const newVisitedCountry = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountry);
        console.log(newVisitedCountry);
    }




    const allCountriesData = use(countriesDataLoad);
    const countriesData = allCountriesData.countries;

    return (
        <div>
            <div className="sticky top-0 bg-white">
                <h1 className="text-3xl text-center font-medium mt-5 underline">The countries number is : {countriesData.length}</h1>

                {/* Visited country name & flag */}

                <div className="container mx-auto py-8">
                    <h3 className="text-xl font-medium">Visited country number : {visitedCountries.length}</h3>

                    <div className="flex gap-3 flex-wrap py-5">
                        {
                            visitedCountries.map((flag, idx) => <img src={flag.flags.flags.png} key={idx} className="h-[50px]" />)
                        }

                    </div>
                </div>
            </div>

            <div className="container mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8 my-8">
                {
                    countriesData.map(country => <Country
                        key={country.ccn3.ccn3}
                        country={country}
                        handleVisitedCountries={handleVisitedCountries}
                    ></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;