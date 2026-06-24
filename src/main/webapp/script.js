const games = [
  {
    title: "Elden Ring",
    img: "https://th.bing.com/th/id/OIP.R8VgxG-LNWa6m_2a1HXolwHaEK?w=279&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    title: "God of War: Ragnarok",
    img: "https://th.bing.com/th?id=OIF.30U3Fu%2fEQGeA8VslLDxIdw&w=320&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    title: "FIFA 23",
    img: "https://th.bing.com/th/id/OIP.iFQwnPFWJtRYSWyvDvGTDwHaEJ?w=318&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    title: "Call of Duty: Modern Warfare II",
    img: "https://th.bing.com/th/id/OIP.A_gv8NcRi0yxShhsQowiiQHaJP?w=141&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    title: "Minecraft",
    img: "https://th.bing.com/th/id/OIP.lZIMzeGro_mjNkcU5lgXaAAAAA?w=176&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
];

const trendingRow = document.getElementById("trending");

games.forEach((game) => {
  const div = document.createElement("div");
  div.className = "poster";

  const img = document.createElement("img");
  img.src = game.img;
  img.alt = game.title;

  const caption = document.createElement("p");
  caption.innerText = game.title;
  caption.style.textAlign = "center";

  div.appendChild(img);
  div.appendChild(caption);
  trendingRow.appendChild(div);
});
