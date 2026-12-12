const forma = document.getElementById("kontaktForma");
const formaPoruka = document.getElementById("formaPoruka");

forma.addEventListener("submit", function (e) {
    e.preventDefault(); //sprijecava da se browser refresha nakon slanja vec kod preuzima

    //brise prazna mjesta
    const ime = document.getElementById("ime").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefon = document.getElementById("telefon").value.trim();
    const tema = document.getElementById("tema").value;
    const kurs = document.getElementById("kurs").value;
    const poruka = document.getElementById("poruka").value.trim();

    const tijelo = `Ime i prezime: ${ime} 
                    E-mail: ${email}
                    Telefon: ${telefon || "-"}
                    Kurs: ${kurs || "-"}
                    ${poruka}`;

    window.location.href = "mailto:info@ipi-akademija.ba"
        + "?subject=" + encodeURIComponent(tema) //konvertuje karaktere u format za link
        + "&body=" + encodeURIComponent(tijelo);

    forma.reset(); 
    formaPoruka.textContent = `Hvala, ${ime}! Otvara se vaš e-mail program s pripremljenom porukom.`;
    formaPoruka.className = "uspjeh";
});

forma.addEventListener("reset", function () {
    formaPoruka.textContent = "";
});