//Vrste riba i dekoracija
const TIPOVI = {
    tropska: { emoji: "🐠", naziv: "Nemo", vrsta: "riba" },
    riba: { emoji: "🐟", naziv: "Dory", vrsta: "riba" },
    napuhaca: { emoji: "🐡", naziv: "Puffer", vrsta: "riba" },
    ajkula: { emoji: "🦈", naziv: "Shark", vrsta: "riba" },
    hobotnica: { emoji: "🐙", naziv: "Squid", vrsta: "riba" },
    rak: { emoji: "🦀", naziv: "Crab", vrsta: "riba" },
    biljka: { emoji: "🌿", naziv: "Plant", vrsta: "dekoracija" },
    klica: { emoji: "🌱", naziv: "Small plant", vrsta: "dekoracija" },
    skoljka: { emoji: "🐚", naziv: "Sea shell", vrsta: "dekoracija" },
    sidro: { emoji: "⚓", naziv: "Anchor", vrsta: "dekoracija" },
    dvorac: { emoji: "🏰", naziv: "Castle", vrsta: "dekoracija" }
};

const akvarij = document.getElementById("akvarij");
let elementi = [];
let sljedeciId = 1; //svaki element ima svoj id

//Dodavanje novog elementa
function dodajElement(tip) { //dodijeli nasumicnu startnu poziciju ali u procentima
    const data = TIPOVI[tip];
    let x = 5 + Math.random() * 85;
    let y;

    if (data.vrsta === "riba") {
        y = 5 + Math.random() * 65;
    } else {
        y = 78 + Math.random() * 6; //ako je dekoracija da bude na pijesku
    }

    const element = { id: sljedeciId++, tip: tip, x: x, y: y };
    elementi.push(element); //doda element
    nacrtajElement(element); //pozove funkciju da ga prikaze
}

//Crtanje elementa u akvarijumu
function nacrtajElement(element) { //crta element
    const podaci = TIPOVI[element.tip];

    const div = document.createElement("div"); //napravi element, dekoraciju ili ribu, kao div
    div.className = "element " + podaci.vrsta;
    div.dataset.id = element.id;
    div.title = podaci.naziv;
    div.textContent = podaci.emoji;
    div.style.left = element.x + "%";
    div.style.top = element.y + "%";

    akvarij.appendChild(div); //doda ga kao child u akvarij
}

document.querySelectorAll(".dodaj").forEach(dugme => {
    dugme.addEventListener("click", () => dodajElement(dugme.dataset.tip)); //svkom dugmetu na paleti dodaje eventlistner da koji poziva dodajelement
    //olaksava dodavanje iz memorije jer ima crtanje zasebno
});