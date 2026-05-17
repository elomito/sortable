let villains = [];

// const Interval = setInterval(() => {
//   if (villains.length > 0) {
//     Display();
//     clearInterval(Interval);
//   } else {
//     fetchData();
//   }
// }, 5000);

const tbody = document.querySelector("#villains-table tbody");
const button = document.getElementById("load");

// button.addEventListener("click", () => {
//   Display();
// });

async function fetchData() {
  const allVillains = await fetch(
    "https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json"
  )
    .then((response) => response.json())
    .catch((it) => {
      console.log("Error fetching data");
      return;
    });

  return allVillains;
}

// Sort takes a data array, the name of the field to sort by, and the sort direction(asc or desc), and returns a sorted array
function Sort(data, field, direction = "asc") {
  if (!Array.isArray(data)) return [];

  // Create a copy to not mutate the original data
  let copy = [...data];

  copy.sort((a, b) => {
    let valA = a[field];
    let valB = b[field];

    if (typeof parseInt(valA, 10) === "number" && typeof parseInt(valB, 10) === "number") {
      return a - b;
    }

    const strA = String(valA).toLowerCase();
    const strB = String(valB).toLowerCase();

    if (strA < strB) return -1;
    if (strA > strB) return 1;

    return 0;
  });

  if (direction === "desc") {
    copy.reverse();
  }

  return copy;
}

// Paginate takes a data array, the page number and page size, and returns a data array with "pageSize" number of elements
function Paginate(data, page, pageSize) {
  if (!Array.isArray(data)) return [];

  page = Math.floor(page) || 1;
  pageSize = Math.floor(pageSize) || 20;

  if (page < 1) {
    page = 1;
  }

  if (pageSize < 1) {
    pageSize = 20;
  }

  let offset = (page - 1) * pageSize;

  return data.slice(offset, offset + pageSize)
}

function Search(data, searchTerm, field = "name") {
  let filtered = data.filter(it => it.name.toLowerCase().includes(searchTerm.toLowerCase()));
  return filtered;
}

function Display(data) {
  tbody.innerHTML = "";
  data.map((it) => {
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

// Event listeners
document.addEventListener("DOMContentLoaded", async () => {
  const allVillains = await fetchData();
  villains = allVillains;
  Display(villains);
})

const searchElem = document.getElementById("search");

searchElem.addEventListener("input", (e) => {
  let filtered = Search(e.target.value);
  Display(filtered);
})