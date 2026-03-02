const proceedBtn = document.getElementById("proceedBtn");
const intro = document.getElementById("intro");
const loading = document.getElementById("loading");
const portfolio = document.getElementById("portfolio");
const progress = document.getElementById("progress");
const percent = document.getElementById("percent");
const text = document.getElementById("loadingText");

proceedBtn.onclick = () => {
  intro.classList.remove("active");
  loading.classList.add("active");

  let p = 0;
  const steps = [30, 60, 100];
  let i = 0;

  const interval = setInterval(() => {
    p += 1;
    progress.style.width = p + "%";
    percent.innerText = p + "%";

    if (p === steps[i]) {
      i++;
      if (p === 30) text.innerText = "Verifying...";
      if (p === 60) text.innerText = "Finalizing...";
    }

    if (p >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loading.classList.remove("active");
        portfolio.classList.add("active");
      }, 500);
    }
  }, 60);
};
