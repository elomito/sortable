let villains = []
async function fetchData(){
   const data = await fetch("https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json")
      .then((response) => response.json()).catch((it)=>{
        console.log("Error fetching data")
        return
      })

    villains = data
} 

    const Interval = setInterval(()=>{
        fetchData()
        if (villains.length > 0){
            clearInterval(Interval)
            console.log(villains)
        }
    },10000)