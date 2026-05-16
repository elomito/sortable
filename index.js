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

function Sort() {}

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
