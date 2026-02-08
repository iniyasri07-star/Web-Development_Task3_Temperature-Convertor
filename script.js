function convert() {
  const input = document.getElementById("tempInput").value;
  const unit = document.getElementById("unit").value;
  const result = document.getElementById("result");
  const mood = document.getElementById("mood");
  const bar = document.getElementById("thermoFill");

  if (input === "") {
    result.innerText = "Start typing 🌸";
    mood.innerText = "";
    bar.style.width = "0%";
    return;
  }

  let celsius;

  if (unit === "celsius") {
    celsius = Number(input);
  } else if (unit === "fahrenheit") {
    celsius = (input - 32) * 5/9;
  } else {
    celsius = input - 273.15;
  }

  const fahrenheit = (celsius * 9/5) + 32;
  const kelvin = celsius + 273.15;

  result.innerHTML = `
    ${celsius.toFixed(2)} °C<br>
    ${fahrenheit.toFixed(2)} °F<br>
    ${kelvin.toFixed(2)} K
  `;

  /* Mood logic */
  if (celsius < 15) {
    mood.innerText = "❄️ Cold Vibes";
    mood.style.color = "#3b82f6";
    bar.style.width = "30%";
  } 
  else if (celsius < 30) {
    mood.innerText = "🌤️ Warm & Pleasant";
    mood.style.color = "#f59e0b";
    bar.style.width = "60%";
  } 
  else {
    mood.innerText = "🔥 Hot Temperature";
    mood.style.color = "#ef4444";
    bar.style.width = "90%";
  }
}
