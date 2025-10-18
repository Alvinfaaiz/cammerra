// ===============================
// Ambil hasil foto dari localStorage
// ===============================
const captures = JSON.parse(localStorage.getItem("captures")) || [];

// ===============================
// Koordinat slot dari Figma
// ===============================
const slots = [
  { x: 30, y: 30, width: 265, height: 199 }, // slot atas
  { x: 30, y: 257, width: 265, height: 199 }, // slot tengah
  { x: 30, y: 484, width: 265, height: 199 }, // slot bawah
];

// ===============================
// Elemen slide (frame PNG)
// ===============================
const slides = document.querySelectorAll(".preview-slide");
let currentIndex = 0;

// Render slide aktif
function renderSlide(index) {
  const slide = slides[index];
  const frameImg = slide.querySelector("img");
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const frame = new Image();
  frame.src = frameImg.src;

  frame.onload = () => {
    canvas.width = frame.width;
    canvas.height = frame.height;

    // gambar frame dasar dulu
    ctx.drawImage(frame, 0, 0);

    // kalau ada foto → masukkan ke slot
    if (captures.length > 0) {
      let loadedCount = 0;

      captures.forEach((dataUrl, i) => {
        if (i < slots.length) {
          const s = slots[i];
          const img = new Image();
          img.src = dataUrl;

          img.onload = () => {
            ctx.drawImage(img, s.x, s.y, s.width, s.height);
            loadedCount++;

            // update slide setelah semua foto berhasil digambar
            if (loadedCount === Math.min(captures.length, slots.length)) {
              slide.innerHTML = "";
              slide.appendChild(canvas);
            }
          };
        }
      });
    } else {
      // kalau belum ada foto → tampilkan frame kosong
      slide.innerHTML = "";
      slide.appendChild(canvas);
    }
  };
}

// Tampilkan slide sesuai index
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    if (i === index) renderSlide(i);
  });
}

// ===============================
// Navigasi frame
// ===============================
document.getElementById("next").onclick = () => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
};

document.getElementById("prev").onclick = () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
};

// ===============================
// Tombol kembali ke kamera
// ===============================
document.getElementById("back").onclick = () => {
  window.location.href = "camera.html";
};

// ===============================
// Download hasil
// ===============================
const overlay = document.getElementById("download-overlay");
const statusText = document.getElementById("download-status");

document.getElementById("download").onclick = () => {
  overlay.classList.remove("hidden");
  statusText.textContent = "Sedang memproses...";

  setTimeout(() => {
    statusText.textContent = "Download selesai!";

    // ambil canvas dari slide aktif
    const activeSlide = slides[currentIndex].querySelector("canvas");
    if (activeSlide) {
      activeSlide.toBlob((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "hasil-foto.png";
        link.click();
      });
    }

    // auto close overlay
    setTimeout(() => {
      overlay.classList.add("hidden");
    }, 1500);
  }, 2000);
};

// klik area luar overlay untuk menutup
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    overlay.classList.add("hidden");
  }
});

// ===============================
// Tampilkan slide pertama saat load
// ===============================
showSlide(currentIndex);
