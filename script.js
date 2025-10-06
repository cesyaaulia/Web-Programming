// === 🌙 DARK MODE ===
const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    darkModeBtn.textContent = 
        document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";
});

// === 📷 TOMBOL FOTO DINAMIS ===
const togglePhotoBtn = document.getElementById("togglePhotoBtn");
const profilePhoto = document.getElementById("profilePhoto");

if (togglePhotoBtn && profilePhoto) {
    togglePhotoBtn.addEventListener("click", () => {
        if (profilePhoto.style.display === "none") {
            profilePhoto.style.display = "block";
            togglePhotoBtn.textContent = "Sembunyikan Foto";
        } else {
            profilePhoto.style.display = "none";
            togglePhotoBtn.textContent = "Tampilkan Foto";
        }
    });
}

// === ✉️ FORM KONTAK ===
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        let notif = document.getElementById("notif");
        if (!notif) {
            notif = document.createElement("p");
            notif.id = "notif";
            form.appendChild(notif);
        }

        if (name === "" || email === "" || message === "") {
            notif.textContent = "Harap isi semua kolom sebelum mengirim!";
            notif.style.color = "red";
        } else {
            notif.textContent = "Pesan berhasil dikirim!";
            notif.style.color = "green";
            form.reset();
        }

        notif.classList.add("show");
    });
}
