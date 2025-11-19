const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

const ul = document.createElement("ul");
ul.classList.add("album-list");

for (let album of albums) {
  const li = document.createElement("li");
  li.textContent = album;
  ul.appendChild(li);
}

document.body.appendChild(ul);
