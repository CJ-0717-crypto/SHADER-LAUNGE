window.addEventListener("load", function () {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(function () {
      preloader.classList.add("hidden");
    }, 500);
  }
});

const welcomeBtn = document.getElementById("welcomeBtn");
const statusMessage = document.getElementById("statusMessage");
let hideMessageTimer = null;

if (welcomeBtn && statusMessage) {
  welcomeBtn.addEventListener("click", function () {
    clearTimeout(hideMessageTimer);

    statusMessage.textContent = "SHADER-LAUNGE වෙබ් අඩවියට සාදරයෙන් පිළිගනිමු!";
    statusMessage.classList.remove("is-fading");

    hideMessageTimer = setTimeout(function () {
      statusMessage.classList.add("is-fading");

      setTimeout(function () {
        if (statusMessage.classList.contains("is-fading")) {
          statusMessage.textContent = "";
          statusMessage.classList.remove("is-fading");
        }
      }, 300);
    }, 3000);
  });
}
