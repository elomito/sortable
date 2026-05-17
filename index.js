let villains = [];

const Interval = setInterval(() => {
  if (villains.length > 0) {
    Display();
    clearInterval(Interval);
  } else {
    fetchData();
  }
}, 5000);

const tbody = document.querySelector("#villains-table tbody");
const button = document.getElementById("load");

button.addEventListener("click", () => {
  Display();
});

async function fetchData() {
  const data = await fetch(
    "https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json"
  )
    .then((response) => response.json())
    .catch((it) => {
      console.log("Error fetching data");
      return;
    });

  villains = data;
}

function Sort() {}

function Paginate() {}

function Search(field) {}

function Display() {
  tbody.innerHTML = "";
  villains.map((it) => {
    console.log(it);
    //add row and colums
    const row = document.createElement("tr");
    const icon = document.createElement("td");
    const img = document.createElement("img");
    const name = document.createElement("td");
    const full_name = document.createElement("td");
    const powerstat = document.createElement("td");
    const race = document.createElement("td");
    const gender = document.createElement("td");
    const height = document.createElement("td");
    const weight = document.createElement("td");
    const place_of_birth = document.createElement("td");
    const alignment = document.createElement("td");

    img.src = it?.images.xs;
    img.style.width = "60px";
    icon.appendChild(img);

    //set data
    name.textContent = it?.name || "NA";
    full_name.textContent = it?.biography?.fullName || "NA";
    powerstat.textContent = it?.name?.powerstats?.toString() || "NA";
    race.textContent = it?.appearance?.race || "NA";
    gender.textContent = it?.appearance?.gender || "NA";
    height.textContent = it?.appearance?.height || "NA";
    weight.textContent = it?.appearance?.weight || "NA";
    place_of_birth.textContent = it?.biography?.placeOfBirth || "NA";
    alignment.textContent = it?.biography?.alignment || "NA";

    row.appendChild(icon);
    row.appendChild(name);
    row.appendChild(full_name);
    row.appendChild(powerstat);
    row.appendChild(race);
    row.appendChild(gender);
    row.appendChild(height);
    row.appendChild(weight);
    row.appendChild(place_of_birth);
    row.appendChild(alignment);

    tbody.appendChild(row);
  });
}
