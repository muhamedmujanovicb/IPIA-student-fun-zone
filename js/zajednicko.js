const pdfBtn = document.getElementById("pdfBtn");
const mailBtn = document.getElementById("mailBtn");

if (pdfBtn) { //samo radi ako stranica ima to dugme
    pdfBtn.addEventListener("click", function () {
        const element = document.getElementById(pdfBtn.dataset.element); //cita data element

        const opcije = {
            margin: 0.4,
            filename: pdfBtn.dataset.naziv + ".pdf",
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: { scale: 2 }, //stavi scale od pdf dokumenta na 2 da rendera rezuluciju duplo da dokument bude citljiv
            jsPDF: { unit: "in", format: "a4", orientation: "landscape" }
        };

        html2pdf().set(opcije).from(element).save().catch(function () { //pretvara element u sliku html2canvas i stavlja je u a4 landscape pdf tj jspdf
            alert("PDF se ne može napraviti kad je stranica otvorena direktno s diska (file://). " //poruka ako export ne radi
                + "Pokrenite stranicu preko lokalnog servera, npr. python -m http.server");
        });
    });
}

if (mailBtn) {//samo radi ako stranica ima to dugme
    const mailModal = document.createElement("div"); //popup se pravi u jsu ovdje da se kod ne ponavlja na svim stranicama
    mailModal.className = "modal";
    //kanban modali
    mailModal.innerHTML = `
        <div class="modal-content">
            <h3>Pošalji mailom</h3>
            <p>Unesite e-mail adresu primaoca:</p>
            <input type="email" id="mailInput" placeholder="ime@primjer.com">
            <p id="mailGreska" class="greska"></p>
            <div class="modal-buttons">
                <button id="mailPosalji">Pošalji</button>
                <button id="mailPonisti" class="sporedno">Poništi</button>
            </div>
        </div>`;
    document.body.appendChild(mailModal);

    const mailInput = document.getElementById("mailInput");
    const mailGreska = document.getElementById("mailGreska");

    function zatvoriMailModal() {
        mailModal.style.display = "none";
        mailInput.value = "";
        mailGreska.textContent = "";
    }

    mailBtn.addEventListener("click", function () {
        mailModal.style.display = "block";
        mailInput.focus();
    });

    document.getElementById("mailPonisti").addEventListener("click", zatvoriMailModal);

    document.getElementById("mailPosalji").addEventListener("click", function () {
        const adresa = mailInput.value.trim();

        if (adresa === "" || !mailInput.checkValidity()) { //provjerava format maila koji je ukucan po browserovom default nacinu provjeravanja
            mailGreska.textContent = "Unesite ispravnu e-mail adresu.";
            return;
        }

        const naziv = mailBtn.dataset.naziv;
        let tijelo = `Pozdrav!\n\nŠaljem ti svoju stranicu "${naziv}" sa IPI Student Fun Zone.\n`;

        if (typeof sadrzajZaMail === "function") { //ako stranica definise funkciju sa tim imenom onda se tekst dodaje u body maila
            tijelo += "\n" + sadrzajZaMail() + "\n";
        }

        tijelo += "\n(Snimak ploče možeš dobiti kao PDF preko dugmeta \"Snimi kao PDF\".)";

        window.location.href = "mailto:" + adresa
            + "?subject=" + encodeURIComponent("IPI Student Fun Zone - " + naziv)
            + "&body=" + encodeURIComponent(tijelo);

        zatvoriMailModal();
    });

    mailInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            document.getElementById("mailPosalji").click();
        }
    });

    window.addEventListener("click", function (e) {
        if (e.target === mailModal) {
            zatvoriMailModal();
        }
    });
}