import React, {useEffect, useState } from "react";

const Weather = () => {
  //API

  const api_key = "a91f24d8a8114a5909ce9a76d549973f";

  // const city_name = "jaipur";

  const [city, setCity] = useState("");
  const [weatherData, setweatherData] = useState(null);

  const [error , setError] = useState("");

  
    
  async function handleWeather() {
    try {
      setError();
       const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q= ${city}&appid=${api_key}&units=metric`
    );

    if (!response.ok) throw new Error ("City not found..");

    const liveData = await response.json();
    setweatherData(liveData);
    console.log(liveData);

  // handleWeather();
   
    } catch (error) {
      setweatherData("");
      setError(error.message);
    }
  }
   
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-image bg-cover">
      <div className="w-full max-w-md bg-blue-200 bg-opacity-50 rounded-lg p-6">
        
        <h1 className="text-5xl font-bold text-center my-4">Weather App 🌍</h1>

        <div className="flex flex-col gap-5">
          
          <input
            className="shadow-2xl p-4 rounded-xl text-black focus:outline-none"
            type="text"
            name=""
            id=""
            placeholder="Enter City Name"
            value={city}
            onChange={(e)=>{setCity(e.target.value)}}

            onKeyDown={(e) => {e.key === "Enter" && handleWeather()}}
          />


          <button className="bg-white py-2 text-blue-700 font-bold rounded-xl hover:bg-blue-700 hover:text-white" 
          onClick={handleWeather}>
            Search Weather 🔍
          </button>
          
        </div>
        
        {error && <p className="text-red-600 text-center mt-4">{error}</p> }  

      {
        weatherData && (<div className="mt-6 text-center">
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt="Cloud"
            className="mx-auto h-32 w-32 object-contain mb-4"
          />

          <h2 className="text-3xl font-bold">{weatherData.name}/{weatherData.sys.country}</h2>
          <p className=" text-xl capitalize">{weatherData.weather[0].description}</p>
          <p className="font-semibold text-5xl mt-2">{weatherData.main.temp}°C</p>
          <div className="grid grid-cols-3 gap-4 mt-6 text-sm text-black">
            <div className="bg-black bg-opacity-25 rounded-xl p-2">
              <p className="font-semibold">Humidity</p>
              <p className="">{weatherData.main.humidity}%</p>
            </div>
            <div className="bg-black bg-opacity-25 rounded-xl p-2">
              <p className="font-semibold">Wind</p>
              <p className="">{weatherData.wind.speed}m/s</p>
            </div>
            <div className="bg-black bg-opacity-25 rounded-xl p-2">
              <p className="font-semibold">Clouds</p>
              <p className="">{weatherData.clouds.all}%</p>
            </div>
          </div>
        </div>)
      }


  
      </div>
    </div>
  );
};

export default Weather;
