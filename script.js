
const $ = id => document.getElementById(id);

// NOMOR WHATSAPP TUJUAN
const nomorWhatsApp = "6282116852233";

// ISI SURAT UNTUK SELPI
const paragraphs = [
    "Haii, Selpi...",

    "Awalnya nggak pernah kepikiran kalau kenal seseorang dari game online bisa sampai bikin aku punya perasaan seperti ini.",

    "Awalnya kita cuma main bareng, bercanda, ngobrol biasa. Tapi lama-lama ada sesuatu yang beda. Apalagi waktu kita masih sering teleponan. Entah kenapa, ngobrol sama kamu rasanya nyaman banget. Bahkan hal-hal kecil yang kita obrolin pun bisa bikin aku senang.",

    "Jujur, aku kangen masa-masa itu. Masa ketika kita bisa ngobrol lama tanpa kehabisan bahan pembicaraan, ketawa bareng, dan saling cerita tentang hal-hal random.",

    "Memang kita jauh. Aku di sini dan kamu di Banten. Kita juga belum pernah bertemu secara langsung. Tapi ternyata, jarak nggak selalu menghalangi seseorang buat punya tempat tersendiri di hati orang lain.",

    "Aku nggak tahu kamu masih punya perasaan yang sama atau nggak. Aku juga nggak mau maksa kamu buat merasakan hal yang sama seperti aku.",

    "Tapi kali ini aku mau jujur, kalau sebenarnya aku suka sama kamu. Aku pengin kita bisa lebih dari sekadar teman yang kenal lewat game.",

    "Jadi, aku mau tanya satu hal..."
];


// MEMBUKA SURAT
$("openButton").addEventListener("click", () => {
    $("intro").classList.add("hidden");
    $("letterCard").classList.remove("hidden");

    typeLetter();
    burst(12);
});


// EFEK MENGETIK SURAT
function typeLetter() {
    let pIndex = 0;

    function next() {
        if (pIndex >= paragraphs.length) {
            $("signature").textContent =
                "Dari seseorang yang pernah menemukan kenyamanan lewat suara kamu di telepon. ❤️";

            $("questionArea").classList.remove("hidden");
            return;
        }

        const p = document.createElement("p");
        $("letterBody").appendChild(p);

        const text = paragraphs[pIndex];
        let i = 0;

        function typeChar() {
            p.textContent += text.charAt(i);
            i++;

            if (i < text.length) {
                setTimeout(typeChar, 22);
            } else {
                pIndex++;
                setTimeout(next, 350);
            }
        }

        typeChar();
    }

    next();
}


// FUNGSI MENGIRIM JAWABAN KE WHATSAPP
function kirimWhatsApp(pesan) {

    const url =
        "https://wa.me/" +
        nomorWhatsApp +
        "?text=" +
        encodeURIComponent(pesan);

    window.open(url, "_blank");
}


// JIKA SELPI MENERIMA
$("yesButton").addEventListener("click", () => {

    const pesan = "Iya, aku mau ❤️";

    $("answerResult").textContent =
        "Makasih, Selpi. ❤️ Semoga ini jadi awal cerita kita.";

    burst(45);

    kirimWhatsApp(pesan);
});


// JIKA SELPI MENOLAK
$("noButton").addEventListener("click", () => {

    const pesan = "Maaf, belum bisa";

    $("answerResult").textContent =
        "Nggak apa-apa, Selpi. Makasih sudah jujur. ❤️";

    kirimWhatsApp(pesan);
});


// MEMBUAT PARTIKEL HATI
function particle(symbol = "♡") {

    const el = document.createElement("span");

    el.className = "floating";
    el.textContent = symbol;

    el.style.left = Math.random() * 100 + "%";
    el.style.fontSize =
        (12 + Math.random() * 19) + "px";

    el.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    $("particles").appendChild(el);

    setTimeout(() => el.remove(), 10500);
}


// HUJAN HATI
function burst(n) {

    for (let i = 0; i < n; i++) {

        setTimeout(() => {

            particle(
                Math.random() > .25 ? "♥" : "✿"
            );

        }, i * 45);
    }
}

setInterval(() => particle(), 850);


// MUSIK LATAR
let audioContext = null;
let musicOn = false;
let musicTimer = null;

const musicButton = $("musicToggle");

musicButton.addEventListener("click", () => {

    if (musicOn) {
        stopMusic();
    } else {
        startMusic();
    }
});


function startMusic() {

    const AudioCtx =
        window.AudioContext ||
        window.webkitAudioContext;

    if (!AudioCtx) return;

    audioContext = new AudioCtx();
    musicOn = true;

    musicButton.innerHTML =
        "♫ <span>Musik: ON</span>";

    const notes = [
        261.63,
        329.63,
        392,
        329.63,
        293.66,
        349.23,
        392,
        349.23
    ];

    let index = 0;

    function note() {

        if (!musicOn || !audioContext) return;

        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();

        osc.type = "sine";

        osc.frequency.value =
            notes[index % notes.length];

        gain.gain.setValueAtTime(
            0.0001,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.04,
            audioContext.currentTime + 0.08
        );

        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            audioContext.currentTime + 0.8
        );

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.start();

        osc.stop(
            audioContext.currentTime + 0.85
        );

        index++;

        musicTimer = setTimeout(note, 900);
    }

    note();
}


function stopMusic() {

    musicOn = false;

    clearTimeout(musicTimer);

    if (audioContext) {

        audioContext.close();
        audioContext = null;
    }

    musicButton.innerHTML =
        "♫ <span>Musik: OFF</span>";
}
