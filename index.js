let villains = [];
let page = 1;
let pageSize = 20;
let sorted = [...villains];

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

function isMissing(v) {
  if (v === undefined || v === null) return true;
  const s = String(v).trim().toLowerCase();
  return s === "" || s === "-" || s === "unknown" || s === "n/a" || s === "null";
}

function extractNumber(v) {
  const m = String(v).match(/-?\d+(?:[.,]\d+)?/g);
  if (!m) return NaN;
  return parseFloat(m[0].replace(/,/g, ""));
}

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
}

function isMissingMeasurement(value) {
  if (!Array.isArray(value)) return isMissing(value);

  const cleaned = value.map(v => String(v).trim().toLowerCase());

  const imperial = cleaned[0] || "";
  const metric = cleaned[1] || "";

  const imperialMissing =
    imperial === "" || imperial === "-" || imperial === "- lb" || imperial === "0 lb";

  const metricMissing =
    metric === "" || metric === "-" || metric === "0 cm" || metric === "0 kg";

  return imperialMissing && metricMissing;
}

function parseHeight(value) {
  if (isMissingMeasurement(value)) return NaN;
  if (!Array.isArray(value)) return NaN;

  const [imperial, metric] = value;

  if (imperial) {
    const match = String(imperial).match(/(\d+)'\s*(\d+)?/);
    if (match) {
      const feet = parseInt(match[1], 10);
      const inches = parseInt(match[2] || "0", 10);
      return feet * 12 + inches;
    }
  }

  if (metric) {
    const text = String(metric).toLowerCase().trim();

    if (text.includes("cm")) {
      const n = parseFloat(text);
      if (!isNaN(n)) return n / 2.54;
    }

    if (text.includes("m")) {
      const n = parseFloat(text);
      if (!isNaN(n)) return (n * 100) / 2.54;
    }
  }

  return NaN;
}

function parseWeight(value) {
  if (isMissingMeasurement(value)) return NaN;
  if (!Array.isArray(value)) return NaN;

  const [imperial, metric] = value;

  if (imperial) {
    const lbs = parseFloat(String(imperial));
    if (!isNaN(lbs) && lbs > 0) return lbs;
  }

  if (metric) {
    const text = String(metric).toLowerCase().trim();
    if (text.includes("kg")) {
      const kg = parseFloat(text);
      if (!isNaN(kg) && kg > 0) return kg * 2.20462;
    }
  }

  return NaN;
}

function Sort(data, field, direction = "asc") {
  if (!Array.isArray(data)) return [];
  const dir = direction === "desc" ? -1 : 1;

  return [...data].sort((a, b) => {
    const va = getNestedValue(a, field);
    const vb = getNestedValue(b, field);

    // Missing values always go to the bottom regardless of direction
    if (isMissing(va) && isMissing(vb)) return 0;
    if (isMissing(va)) return 1;
    if (isMissing(vb)) return -1;


    if (field === "appearance.height") {
      const na = parseHeight(va);
      const nb = parseHeight(vb);

      if (isNaN(na) && isNaN(nb)) return 0;
      if (isNaN(na)) return 1;
      if (isNaN(nb)) return -1;

      return (na - nb) * dir;
    }

    if (field === "appearance.weight") {
      const na = parseWeight(va);
      const nb = parseWeight(vb);

      if (isNaN(na) && isNaN(nb)) return 0;
      if (isNaN(na)) return 1;
      if (isNaN(nb)) return -1;

      return (na - nb) * dir;
    }


    const na = extractNumber(va);
    const nb = extractNumber(vb);
    if (!isNaN(na) && !isNaN(nb)) return (na - nb) * dir;

    const sa = String(va).trim().toLowerCase();
    const sb = String(vb).trim().toLowerCase();
    if (sa < sb) return -1 * dir;
    if (sa > sb) return 1 * dir;
    return 0;
  });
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
    powerstat.textContent = it?.powerstats ? 
    Object.entries(it.powerstats)
      .map(([key, val]) => `${key}: ${val}`)
      .join('\n')
      : "NA";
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
// Document load
document.addEventListener("DOMContentLoaded", async () => {
  const allVillains = await fetchData();
  villains = allVillains;
  Display(Paginate(villains, page, pageSize));

  sorted = [...villains];

  const totalPages = Math.ceil(
		villains.length / pageSize
	);

  const pageInfo = document.getElementById("pageInfo");
  pageInfo.textContent = `${page} / ${totalPages}`;
})

// Search element
const searchElem = document.getElementById("search");

searchElem.addEventListener("input", (e) => {
  let filtered = Search(sorted, e.target.value);
  page = 1;

  const totalPages = Math.ceil(filtered.length / pageSize);
  const pageInfo = document.getElementById("pageInfo");
  pageInfo.textContent = `${page} / ${totalPages}`;

  Display(Paginate(filtered, page, pageSize));
})

// Pagination buttons
const nextBtn = document.getElementById("nextPage");
const prevBtn = document.getElementById("prevPage");

nextBtn.addEventListener("click", () => {
  const totalPages = Math.ceil(
		sorted.length / pageSize
	);
  const pageInfo = document.getElementById("pageInfo");

	if (page < totalPages) {
		page++;
    pageInfo.textContent = `${page} / ${totalPages}`;
    
    document.getElementById("search").value = "";
    Display(Paginate(sorted, page, pageSize));
	}
})

prevBtn.addEventListener("click", () => {
  const totalPages = Math.ceil(
		sorted.length / pageSize
	);
  const pageInfo = document.getElementById("pageInfo");

  if (page > 1) {
    page--;
  }

  pageInfo.textContent = `${page} / ${totalPages}`;
  
  document.getElementById("search").value = "";
  Display(Paginate(sorted, page, pageSize));
})

// Sorting
document.addEventListener("DOMContentLoaded", () => {
  let sortState = { field: "name", direction: "asc" };

  function applySort() {
    document.getElementById("search").value = "";

    sorted = Sort(villains, sortState.field, sortState.direction);
    page = 1;

    const totalPages = Math.ceil(sorted.length / pageSize);
    const pageInfo = document.getElementById("pageInfo");
    pageInfo.textContent = `${page} / ${totalPages}`;

    Display(Paginate(sorted, page, pageSize));
  }

  document.querySelectorAll("#villains-table th.sortable").forEach(th => {
    th.style.cursor = "pointer";
    th.addEventListener("click", () => {
      const field = th.dataset.key;
      sortState.direction =
        sortState.field === field && sortState.direction === "asc" ? "desc" : "asc";
      sortState.field = field;

      document.querySelectorAll("#villains-table th").forEach(h => h.removeAttribute("aria-sort"));
      th.setAttribute("aria-sort", sortState.direction === "asc" ? "ascending" : "descending");

      applySort();
    });
  });

  applySort();
});

// Select
const select = document.getElementById('pageSize');

select.addEventListener('change', (e) => {
  pageSize = parseInt(e.target.value);
  if (isNaN(pageSize)) {
      Display(Paginate(sorted, page, sorted.length));
  } else {
      Display(Paginate(sorted, page, pageSize));
  }

  const totalPages = Math.ceil(
		sorted.length / (isNaN(pageSize) ? sorted.length : pageSize)
	);
  
  const pageInfo = document.getElementById("pageInfo");
  pageInfo.textContent = `${page} / ${totalPages}`;
});