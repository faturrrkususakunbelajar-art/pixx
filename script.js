function orderWA(productName) {
    const phoneNumber = "6285743473837"; // Format internasional (ganti 0 jadi 62)
    const message = `Halo Kedai Digital, saya ingin memesan menu: *${productName}*.\nMohon info detail pembayarannya.`;
    
    // Encode pesan untuk URL
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Buka tab baru ke WhatsApp
    window.open(url, '_blank');
}

// Efek Scroll Halus (Smooth Scroll)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
