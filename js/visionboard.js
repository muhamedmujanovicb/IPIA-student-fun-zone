// ======= Vision Board Logic =======

// Odaberi glavni element
const board = document.getElementById("board");

// ======= Tekstura pluta nacrtana u canvasu =======
function napraviPlutoTeksturu() {
    const platno = document.createElement("canvas"); //koristi se u memoriji za crtanje
    platno.width = 200;
    platno.height = 200;
    const ctx = platno.getContext("2d"); //pen za crtanje

    ctx.fillStyle = "#b5835a";
    ctx.fillRect(0, 0, platno.width, platno.height); //sam crta cork

    const nijanse = ["#8a5a33", "#9c6a3f", "#c99a6b", "#d9b083", "#7a4d2a"];

    for (let i = 0; i < 2500; i++) {
        ctx.fillStyle = nijanse[Math.floor(Math.random() * nijanse.length)];
        ctx.globalAlpha = 0.25 + Math.random() * 0.5;
        ctx.beginPath();
        ctx.arc(Math.random() * 200, Math.random() * 200, 0.5 + Math.random() * 2, 0, Math.PI * 2);
        ctx.fill();
    }

    board.style.backgroundImage = `url(${platno.toDataURL()})`;
}

napraviPlutoTeksturu();

// ======= Znacke (slike) nacrtane u canvasu =======
function nacrtajZnacku(tekst, boja, bojaTeksta) {
    const platno = document.createElement("canvas");
    platno.width = 240;
    platno.height = 240;
    const ctx = platno.getContext("2d");

    ctx.fillStyle = boja;
    ctx.beginPath();
    ctx.roundRect(30, 30, 180, 180, 28);
    ctx.fill();

    ctx.fillStyle = bojaTeksta;
    ctx.font = "bold 52px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(tekst, 120, 122, 170);

    return platno.toDataURL();
}

const sampleImages = [
    nacrtajZnacku("HTML5", "#e44d26", "#ffffff"),
    nacrtajZnacku("CSS3", "#264de4", "#ffffff"),
    nacrtajZnacku("JS", "#f0db4f", "#1d2b45"),
    nacrtajZnacku("WP", "#2a9d8f", "#ffffff")
];

const addNoteBtn = document.getElementById("addNoteBtn");
const addImageBtn = document.getElementById("addImageBtn");
const addQuoteBtn = document.getElementById("addQuoteBtn");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");

// Boje za ljepljive bilješke
const colors = ["color1", "color2", "color3", "color4", "color5", "color6"];

const sampleQuotes = [
  "“Svaka dovoljno napredna tehnologija jednaka je magiji.” –Arthur C. Clarke ",
  "“Tehnologija je riječ koja opisuje nešto što još ne funkcionira.” - Douglas Adams",
  "“Ne osnivate zajednice. Zajednice već postoje. Pitanje koje treba postaviti je kako im možete pomoći da budu bolje.”– Mark Zuckerberg"
];

// ======= Usluzni program za stvaranje stavki koje se mogu povlaciti i brisati =======
function makeDraggable(el) {
  let offsetX, offsetY;

  // Kreiranje delete (X) button
  const delBtn = document.createElement("button");
  delBtn.textContent = "📌";
  delBtn.className = "delete-btn";
  el.appendChild(delBtn);

  // Brisanje elementa na click
  delBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent starting drag
    el.remove();
  });

  // logika povlacenja
  el.addEventListener("mousedown", dragStart);

  function dragStart(e) {
    if (e.target === delBtn) return; // preskoci povlacenja ako se klikne X
    offsetX = e.clientX - el.offsetLeft;
    offsetY = e.clientY - el.offsetTop;
    document.addEventListener("mousemove", drag);
    document.addEventListener("mouseup", dragEnd);
  }

  function drag(e) {
    e.preventDefault();
    el.style.left = e.clientX - offsetX + "px";
    el.style.top = e.clientY - offsetY + "px";
  }

  function dragEnd() {
    document.removeEventListener("mousemove", drag);
    document.removeEventListener("mouseup", dragEnd);
  }
}

// ======= Dodaj Post It =======
addNoteBtn.addEventListener("click", () => {
  const note = document.createElement("div");
  note.className = "note " + colors[Math.floor(Math.random() * colors.length)];
  note.contentEditable = "true";
  note.style.left = Math.random() * 500 + "px";
  note.style.top = Math.random() * 300 + "px";
  note.textContent = "Napiši nešto...";
  makeDraggable(note);
  board.appendChild(note);
});

// ======= Dodatj sliku =======
addImageBtn.addEventListener("click", () => {
  const div = document.createElement("div");
  div.className = "pinned-img";
  div.style.left = Math.random() * 400 + "px";
  div.style.top = Math.random() * 250 + "px";
  const img = document.createElement("img");
  img.src = sampleImages[Math.floor(Math.random() * sampleImages.length)];
  div.appendChild(img);
  makeDraggable(div);
  board.appendChild(div);
});

// ======= Dodaj citat =======
addQuoteBtn.addEventListener("click", () => {
  const q = document.createElement("div");
  q.className = "quote";
  q.textContent = sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)];
  q.style.left = Math.random() * 400 + "px";
  q.style.top = Math.random() * 250 + "px";
  q.contentEditable = "true";
  makeDraggable(q);
  board.appendChild(q);
});

// ======= Snimi Visual Board =======
saveBtn.addEventListener("click", saveBoard);

function saveBoard() {
  const items = [];
  document.querySelectorAll("#board > div").forEach((el) => {
    const data = {
      type: el.classList.contains("note")
        ? "note"
        : el.classList.contains("quote")
        ? "quote"
        : "image",
      className: el.className,
      html: el.innerHTML,
      left: el.style.left,
      top: el.style.top,
    };
    items.push(data);
  });
  localStorage.setItem("visionBoardItems", JSON.stringify(items));
  alert("Ploča je spremljena!");
}

// ======= Ucitaj Visual Board =======
function loadBoard() {
  const data = localStorage.getItem("visionBoardItems");
  if (!data) return;
  const items = JSON.parse(data);
  items.forEach((item) => {
    const div = document.createElement("div");
    div.className = item.className;
    div.style.left = item.left;
    div.style.top = item.top;
    div.innerHTML = item.html;
    if (item.type !== "image") div.contentEditable = "true";
    makeDraggable(div);
    board.appendChild(div);
  });
}
loadBoard();

// ======= Ocisti Visual Board =======
clearBtn.addEventListener("click", () => {
  if (confirm("Clear the board?")) {
    board.innerHTML = "";
    localStorage.removeItem("visionBoardItems");
  }
});

// Sadrzaj ploce za posalji mailom
function sadrzajZaMail() {
    let tekst = "Moje bilješke i citati:\n";
    const elementi = document.querySelectorAll("#board .note, #board .quote");
    if (elementi.length === 0) {
        tekst += "  (ploča je prazna)\n";
    }
    elementi.forEach((el) => {
        const sadrzaj = el.textContent.replace("📌", "").trim(); //da se pin ne pojavljuje u tekstu
        tekst += "  - " + sadrzaj + "\n";
    });
    return tekst;
}
