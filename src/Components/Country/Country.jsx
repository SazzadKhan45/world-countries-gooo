import { useState } from "react";

const Country = ({ country, handleVisitedCountries }) => {

    const [visited, setVisited] = useState(false);


    // Handle click function
    const handleVisited = (country) => {
        setVisited(!visited);
        handleVisitedCountries(country);
    }


    return (
        <div className={`${visited ? 'bg-amber-100 rounded-lg border-2 border-amber-700 p-4' : 'rounded-lg border-2 border-amber-700 p-4'}`}>
            <div className="flex gap-5">
                <div className="w-[50%]">
                    <img className="h-[100px]  w-full rounded shadow-gray-800" src={country.flags.flags.png} alt="" />
                </div>
                <div className="w-[50%] py-2">
                    <h2 className="text-lg font-medium">Name : {country.name.common}</h2>
                    <p className="text-gray-600 font-medium">Capital : {country.capital.capital[0]}</p>
                    <p className="text-gray-600 font-medium">population : {country.population.population}</p>
                    <p className="text-gray-600 font-medium">Area : {country.area.area}</p>
                </div>
            </div>
            <div className="mt-5 space-x-4">

                <button onClick={()=>handleVisited(country)} className="bg-green-600 px-4 py-1 rounded-lg text-white font-medium cursor-pointer">
                    {
                        visited ? "Visited" : "Visit"
                    }
                </button>

            </div>
        </div>
    );
};

export default Country;