const ekleBtn = document.getElementById("ekleBtn");
const gorevInput = document.getElementById("gorevInput");
const gorevListesi = document.getElementById("gorevListesi");

const tumu = document.getElementById("tumu");
const bitenler = document.getElementById("bitenler");
const bitmeyenler = document.getElementById("bitmeyenler");


// Kayıtlı görevleri oku. Kayıt yoksa boş diziyle başla.
let gorevler = JSON.parse(localStorage.getItem("gorevler")) || [];

let tikliler = JSON.parse(localStorage.getItem("tikliler")) || [];


function kaydet() {
    localStorage.setItem("gorevler", JSON.stringify(gorevler));
}




// 1. İŞ: ekrana kart çizer
function kartOlustur(yazi) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = yazi;
    li.appendChild(span);     // yazıyı karta ekle

    const tik = document.createElement("input");
    tik.type = "checkbox";
    li.prepend(tik);
    tik.checked = tikliler.includes(yazi); // daha önce tiklendiyse işaretli başlasın

    // tik konunca ya da kaldırılınca not et
    function tikDegisti() {
        if (tik.checked) {
            tikliler.push(yazi);                          // listeye ekle
        } else {
            tikliler.splice(tikliler.indexOf(yazi), 1);   // listeden çıkar
        }
        localStorage.setItem("tikliler", JSON.stringify(tikliler)); // kaydet
    }
    tik.addEventListener("change", tikDegisti);

    const silBtn = document.createElement("button");
    silBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';

    function gorevSil() {
        li.remove();
        const sira = gorevler.indexOf(yazi);
        gorevler.splice(sira, 1);
        localStorage.setItem("gorevler",
            JSON.stringify(gorevler));

        // silinen görev tikliyse notunu da sil
        if (tik.checked) {
            tikliler.splice(tikliler.indexOf(yazi), 1);
            localStorage.setItem("tikliler", JSON.stringify(tikliler));
        }
    }
    silBtn.addEventListener("click", gorevSil);
    li.appendChild(silBtn);

    gorevListesi.appendChild(li);
}

// 2. İŞ: "Ekle"ye basınca çalışır
function gorevEkle() {
    const yazi = gorevInput.value.trim();

    if (yazi === "") {
        alert("Lütfen bir görev yaz!");
    } else {
        kartOlustur(yazi);   // kartı çiz
        gorevler.push(yazi); // listeye koy
        localStorage.setItem("gorevler", JSON.stringify(gorevler)); // yeni halini kaydet
        gorevInput.value = "";

    }
}

ekleBtn.addEventListener("click", gorevEkle);

function enterKontrol(event) {
if (event.key === "Enter") {
    gorevEkle();
    }
}

gorevInput.addEventListener("keydown",enterKontrol);

// sayfa açılınca: kayıtlı her görev için kart çiz
gorevler.forEach(kartOlustur);


function sekmeSec(sekme) {
    tumu.classList.remove("secili");
    bitenler.classList.remove("secili");
    bitmeyenler.classList.remove("secili");

    sekme.classList.add("secili");
    localStorage.setItem("sekme", sekme.id);
}

function bitenleriGoster() {
    gorevListesi.classList.add("sadece-biten");
    sekmeSec(bitenler);
    gorevListesi.classList.remove("sadece-kalan");
}


bitenler.addEventListener("click", bitenleriGoster);

function hepsiniGoster() {
    gorevListesi.classList.remove("sadece-biten");
    gorevListesi.classList.remove("sadece-kalan");
    sekmeSec(tumu);
}

tumu.addEventListener("click", hepsiniGoster);


function kalanlariGoster() {
    gorevListesi.classList.remove("sadece-biten");
    gorevListesi.classList.add("sadece-kalan");

    sekmeSec(bitmeyenler);
}

bitmeyenler.addEventListener("click", kalanlariGoster);

const sonSekme = localStorage.getItem("sekme");
if (sonSekme === "bitenler") {
    bitenleriGoster();
}
else if (sonSekme === "bitmeyenler") {
    kalanlariGoster();
}






