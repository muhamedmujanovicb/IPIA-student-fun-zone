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
    div.dataset.id = element.id; //pohranjuje id na html elementu
    div.title = podaci.naziv;
    div.textContent = podaci.emoji;
    div.style.left = element.x + "%";
    div.style.top = element.y + "%";

    const obrisi = document.createElement("button");
    obrisi.className = "obrisi";
    obrisi.textContent = "❌";
    obrisi.title = "Obriši";
    obrisi.addEventListener("pointerdown", e => e.stopPropagation()); //da prekine event na dugmetu da ne dodje do ribe, jer bi vuklo onda ribu a ne kliknulo x
    obrisi.addEventListener("click", () => obrisiElement(element.id, div));
    div.appendChild(obrisi);

    omoguciPomjeranje(div, element);
    akvarij.appendChild(div);
}

document.querySelectorAll(".dodaj").forEach(dugme => {
    dugme.addEventListener("click", () => dodajElement(dugme.dataset.tip)); //svkom dugmetu na paleti dodaje eventlistner da koji poziva dodajelement
    //olaksava dodavanje iz memorije jer ima crtanje zasebno
});

//Brisanje elementa
function obrisiElement(id, div) {
    elementi = elementi.filter(el => el.id !== id); //pravi novu listu sa svim elementima osim onog sa ovim ID-jem i tako ga obrise
    div.remove(); //brise ga sa ekrana
}

//Pomjeranje elementa
function omoguciPomjeranje(div, element) {
    div.addEventListener("pointerdown", e => {e.preventDefault(); //prekine browser u pokretanju svog draga emojia
        div.setPointerCapture(e.pointerId); //popravlja problem sa trzanjem da riba ne pobjegne pri dragganju
        div.classList.add("vuce"); //ukljucuje dragging style

        const okvir = akvarij.getBoundingClientRect(); //promjenjen ovaj dio jer riba kad se u toku plivanja klikne pobjegne daleko od cursora
        const pomakX = e.clientX - okvir.left - akvarij.clientLeft - div.offsetLeft;
        const pomakY = e.clientY - okvir.top - akvarij.clientTop - div.offsetTop;

        function pomjeri(e) {
            let x = e.clientX - okvir.left - akvarij.clientLeft - pomakX;
            let y = e.clientY - okvir.top - akvarij.clientTop - pomakY;
            //da riba ne bjezi iz okvira akvarijuma
            x = Math.max(0, Math.min(x, akvarij.clientWidth - div.offsetWidth));
            y = Math.max(0, Math.min(y, akvarij.clientHeight - div.offsetHeight));

            element.x = x / akvarij.clientWidth * 100; //konvertuje pixele u postotke
            element.y = y / akvarij.clientHeight * 100;
            div.style.left = element.x + "%";
            div.style.top = element.y + "%";
        }

        function pusti() { //brise dragging style i oba listenera tako da riba ne prati mis
            div.classList.remove("vuce");
            div.removeEventListener("pointermove", pomjeri);
            div.removeEventListener("pointerup", pusti);
        }

        div.addEventListener("pointermove", pomjeri);
        div.addEventListener("pointerup", pusti);
    });
}

//Boja vode
const bojaVode = document.getElementById("bojaVode");
bojaVode.addEventListener("input", () => { //boja vode se mijenja stalno kako se mis krece po color pickeru da se boja mijenja live
    akvarij.style.setProperty("--voda", bojaVode.value);
});

//Snimi kao PNG
document.getElementById("pngBtn").addEventListener("click", () => {
    html2canvas(akvarij).then(canvas => { //uradi screenshot akvarijuma kao kanvas i spasi ga
        const link = document.createElement("a");
        link.download = "Akvarijum.png"; //pravi nevidljivi link i browser ga sam klikne pa pokrene download
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
});

//Ocisti akvarijum
document.getElementById("ocistiBtn").addEventListener("click", () => {
    if (elementi.length === 0) { //ako je akvarijum prazan ne radi nista
        return;
    }
    if (confirm("Da li želite očistiti cijeli akvarijum?")) { //browserov ok cancel dialog
        elementi = [];
        akvarij.querySelectorAll(".element").forEach(el => el.remove());
    }
});

//Sadrzaj akvarijuma za "Posalji mailom"
function sadrzajZaMail() {
    if (elementi.length === 0) {
        return "Moj akvarijum je još prazan.";
    }

    const brojac = {};
    elementi.forEach(el => {
        brojac[el.tip] = (brojac[el.tip] || 0) + 1; //broji tipove elemenata pa kaze koliko cega ima u mailu
    });

    let tekst = "U mom akvarijumu se nalazi:\n";
    for (const tip in brojac) {
        tekst += `  ${TIPOVI[tip].emoji} ${TIPOVI[tip].naziv} x ${brojac[tip]}\n`;
    }
    return tekst; //vraca tekst lijepo prikazan sa svim prebrojanim tipovima
}

//localStorage
function spremi() {
    localStorage.setItem("akvarijum", JSON.stringify({ elementi: elementi, voda: bojaVode.value })); //podaci u tekst
}

function ucitaj() {
    const spremljeno = JSON.parse(localStorage.getItem("akvarijum")); //tekst u podatke
    if (!spremljeno) { //fail fast check
        return;
    }

    elementi = spremljeno.elementi; //pokupi elemente
    elementi.forEach(nacrtajElement); //nacrta elemente
    elementi.forEach(el => sljedeciId = Math.max(sljedeciId, el.id + 1)); //dodijeli id

    bojaVode.value = spremljeno.voda;
    akvarij.style.setProperty("--voda", spremljeno.voda);
}

ucitaj();
window.addEventListener("beforeunload", spremi); //da se spremi kad se stranica treba zatvoriti

//Iznenadi me
document.getElementById("iznenadiBtn").addEventListener("click", () => {
    const tipovi = Object.keys(TIPOVI);
    for (let i = 0; i < 10; i++) {
        dodajElement(tipovi[Math.floor(Math.random() * tipovi.length)]); //iz vision board randoma
    }
});