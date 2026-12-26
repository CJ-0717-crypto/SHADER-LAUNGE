window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("hidden");
    }, 350);
  }
});

const welcomeBtn = document.getElementById("welcomeBtn");
const statusMessage = document.getElementById("statusMessage");
let hideMessageTimer = null;

if (welcomeBtn && statusMessage) {
  welcomeBtn.addEventListener("click", () => {
    clearTimeout(hideMessageTimer);
    statusMessage.classList.remove("is-fading");
    statusMessage.textContent = "SHADER-LAUNGE වෙත සාදරයෙන් පිළිගනිමු!";

    hideMessageTimer = setTimeout(() => {
      statusMessage.classList.add("is-fading");
    }, 3000);
  });
}
