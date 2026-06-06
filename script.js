async function getWeather(){

let city=document.getElementById("city").value;

let response=await fetch(`https://wttr.in/${city}?format=j1`);

let data=await response.json();

document.getElementById("result").innerHTML=
`<h3>${city}</h3>
<p>Temperature: ${data.current_condition[0].temp_C}°C</p>
<p>Humidity: ${data.current_condition[0].humidity}%</p>`;
}