const apikey = "3a93963e5d9513569da5ba7b0a7f0806";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const search = document.querySelector(".search input");
const btn = document.querySelector(".search button");
const ciity =document.querySelector(".city");
const desc = document.querySelector(".desc");
const  temp= document.querySelector(".temp");
const humi=  document.querySelector(".humidity");
const  wind =  document.querySelector(".wind");
const icon = document.querySelector(".icon")

async function checkwether(city){
    const response = await fetch(apiurl + city + `&appid=${apikey}`)
  if(response.status==404){
   document.querySelector(".err").style.display="block"
   document.querySelector(".weather").style.display="none"
  }
  else{
    var data = await response.json()
    ciity.innerHTML = data.name;
   desc.innerHTML = data.weather[0].description;
    temp.innerHTML =Math.round(data.main.temp) +"°c";
  humi.innerHTML = data.main.humidity + "%";
   wind.innerHTML = data.wind.speed + "km/h";

   if(data.weather[0].main == "Clouds"){
icon.src = "clouds.png"
   }else if(data.weather[0].main == "Clear"){
icon.src = "clear.png";}
else if(data.weather[0].main == "Rain"){
icon.src = "rain.png";}
else if(data.weather[0].main == "Drizzle"){
icon.src = "drizzle.png";
}
else if(data.weather[0].main == "Mist"){
icon.src = "mist.png";
}
document.querySelector(".weather").style.display = "block"
   document.querySelector(".err").style.display="none"
   localStorage.setItem("last", city);

}
}

btn.addEventListener("click",()=>{
   checkwether(search.value); 
 })

window.addEventListener("load",()=>{
       const savedCity = localStorage.getItem("last");
       search.value = savedCity
    if (savedCity) {
        checkwether(savedCity);
    }
}
)