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

function Paginate() {}

function Search(field) {

}

function Display(data){
  const table = document.getElementById("table-data")
  Array(data).map((it)=>{
    table.n
  })
}
