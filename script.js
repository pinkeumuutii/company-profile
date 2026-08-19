// detail view collection
const detailButtons = document.querySelectorAll(".detail-btn");

detailButtons.forEach(function(button) {
    button.addEventListener("click", function(event) {
        event.preventDefault();

        const product = button.dataset.product;

        if (product === "Bloom") {
            alert("Mutéra Bloom\nFloral • Soft • Romantic\n\nCocok untuk suasana santai, momen romantis, dan feminin yang memberikan kesan lembut dan manis");
        } else if (product === "Velvet") {
            alert("Mutéra Velvet \nSweet • Elegant • Warm\n\nCocok untuk suasana malam yang memberikan kesan hangat dan elegan");
        } else if (product === "Noir") {
            alert("Mutéra Noir\nWoody • Bold • Mysterious\n\nCocok untuk acara formal atau saat ingin tampil lebih percaya diri dengan kesan misterius dan dewasa ");
        } else if (product === "Lumière") {
            alert("Mutéra Lumière\nFresh • Clean • Bright\n\nCocok untuk aktivitas sehari hari, kuliah, kerja, ataupun acara outdoor. Parfum ini memberikan kesan yang segar, bersih, ringan, dan effortless.");
        }
    });
});


// js untuk form contact
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (nama === "" || email === "" || message === "") {
        alert("Harap isi semua kolom.");
    } else {
        alert("Terima kasih, " + nama + "! Pesan kamu sudah dikirim.");

        contactForm.reset();
    }
});