const heatmap = document.getElementById("heatmap");
const habitInput = document.getElementById("habitName");
const habitLabel = document.getElementById("currentHabit");

let habit = localStorage.getItem("habit") || "";
let data = JSON.parse(localStorage.getItem("habitData") || "{}");

function saveHabit() {
  habit = habitInput.value.trim();
  if (!habit) return alert("Enter habit name");

  localStorage.setItem("habit", habit);
  habitLabel.textContent = `Tracking: ${habit}`;
}

function toggleDay(dateKey, el) {
  data[dateKey] = !data[dateKey];
  localStorage.setItem("habitData", JSON.stringify(data));
  el.classList.toggle("active", data[dateKey]);
}

function buildHeatmap() {
  heatmap.innerHTML = "";

  const today = new Date();

  for (let i = 27; i >= 0; i--) {
    const d = new Date();
    d.setDate(today.getDate() - i);

    const key = d.toISOString().split("T")[0];

    const div = document.createElement("div");
    div.className = "day" + (data[key] ? " active" : "");

    const span = document.createElement("span");
    span.textContent = d.getDate();

    div.appendChild(span);
    div.onclick = () => toggleDay(key, div);

    heatmap.appendChild(div);
  }
}

if (habit) habitLabel.textContent = `Tracking: ${habit}`;

buildHeatmap();
