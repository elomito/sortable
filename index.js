let villains = [];
fetchData();

// const Interval = setInterval(() => {
//   if (villains.length > 0) {
//     villains = fetchData();
//     clearInterval(Interval);
//   }
// }, 10000);

const table = document.getElementById("villains-table");

async function fetchData() {
  const data = await fetch(
    "https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json",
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
  Array(villains).map((it, index) => {
    console.log(it);
    //add row and colums
    const row = table.insertRow(index);
    const icon = row.insertCell(0);
    const name = row.insertCell(1);
    const full_name = row.insertCell(2);
    const powerstat = row.insertCell(3);
    const race = row.insertCell(4);
    const gender = row.insertCell(5);
    const height = row.insertCell(6);
    const weight = row.insertCell(7);
    const place_of_birth = row.insertCell(8);
    const alignment = row.insertCell(9);

    //set data
    name.textContent = it.name;
    // full_name.textContent = it.biography"]["fullName"];
    powerstat.textContent = it.name.powerstats.toString();
    race.textContent = it.appearance.race;
    gender.textContent = it.appearance.gender;
    height.textContent = it.appearance.height;
    weight.textContent = it.appearance.weight;
    place_of_birth.textContent = it.biography.placeOfBirth;
    alignment.textContent = it.biography.alignment;
  });
}
