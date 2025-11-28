window.addEventListener('load', () => {
    const loader = document.getElementById("loader");
    loader.style.opacity = "0";
    setTimeout(() => loader.style.display = "none", 500);
});

async function weather(){

     const loader = document.getElementById("loader");
    
    loader.style.display = "flex";
    loader.style.opacity = "1";

    const city= document.getElementById("int").value.trim();
    const apikey= "68d41866ce4b4a24ae9102606251210";

    const weatherurl=`https://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}&aqi=yes`;
    const forcast=`https://api.weatherapi.com/v1/forecast.json?key=${apikey}&q=${city}`;

    try{
            const res= await fetch(weatherurl);
    const dataget= await res.json();

    const res1= await fetch(forcast);
    const fordata=await res1.json();
    

    if(dataget.error){
        document.getElementById("result").textContent="city not found 404";
        return;
    }



    function daynight(){

        const dn=dataget.current.is_day;

        if(dn==0){
            const cj='Night';
            return cj;
        }
        else{
            const vb='Day';
            return vb;
        }
    
    };

    const txt=`
    🌍 Location=${dataget.location.name},${dataget.location.country}
    🕒 Local Time=${dataget.location.localtime}
    🔴 AQI=${dataget.current.air_quality.co}
    🌬️ Wind Speed=${dataget.current.wind_kph}kph
    🌡️ Temp=${dataget.current.temp_c}°C
    🟢 Day/Night=${daynight()}
    🌤 Cloud=${dataget.current.cloud}%
    🌡️ Max Temp=${fordata.forecast.forecastday[0].day.maxtemp_c}°C
    🌡️ Min Temp=${fordata.forecast.forecastday[0].day.mintemp_c}°C
    🚨 Last Update=${dataget.current.last_updated}`;

    document.getElementById("result").textContent=txt;
    }finally {
        loader.style.opacity = "0";
        setTimeout(() => loader.style.display = "none", 500);}

}