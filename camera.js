// akses kamera
navigator.mediaDevices
  .getUserMedia({ video: true })
  .then((stream) => {
    document.getElementById("video").srcObject = stream;
  })
  .catch((err) => console.error("Gagal akses kamera:", err));

const video = document.getElementById("video");
const captureBtn = document.getElementById("capture");
const slots = document.querySelectorAll(".layout-preview .slot");

let capturedPhotos = [];

captureBtn.addEventListener("click", () => {
  if (video.videoWidth === 0 || video.videoHeight === 0) return;

  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataURL = canvas.toDataURL("image/png");

  for (let i = 0; i < slots.length; i++) {
    if (!slots[i].querySelector("img")) {
      const img = document.createElement("img");
      img.src = dataURL;
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.objectFit = "cover";
      slots[i].appendChild(img);

      capturedPhotos[i] = dataURL;
      break;
    }
  }

  localStorage.setItem("captures", JSON.stringify(capturedPhotos));
});

// tombol preview → pindah ke result.html
document.getElementById("preview").onclick = () => {
  window.location.href = "result.html";
};
