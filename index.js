let villains = [];
async function fetchData() {
  const data = await fetch(
    "https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json",
  )
    .then((response) => response.json())
    .catch((it) => {
      console.log("Error fetching data");
      return;
    });

  return data;
}

const Interval = setInterval(() => {
  villains = fetchData();
  if (villains.length > 0) {
    clearInterval(Interval);
    console.log(villains);
  }
}, 10000);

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

function Search(field) {

}

function Display(data){
  const table = document.getElementById("table-data")
  Array(data).map((it)=>{
    table.n
  })
}
