
const nomorWhatsApp = "6282116852233";

// Jika Selpi menerima
$("yesButton").addEventListener("click", () => {
    const pesan = "Iya, aku mau ❤️";

    const url = "https://wa.me/" + nomorWhatsApp +
        "?text=" + encodeURIComponent(pesan);

    window.open(url, "_blank");

    $("answerResult").textContent =
        "Terima kasih, Selpi ❤️";
});

// Jika Selpi menolak
$("noButton").addEventListener("click", () => {
    const pesan = "Maaf, belum bisa";

    const url = "https://wa.me/" + nomorWhatsApp +
        "?text=" + encodeURIComponent(pesan);

    window.open(url, "_blank");

    $("answerResult").textContent =
        "Terima kasih sudah jujur, Selpi ❤️";
});
