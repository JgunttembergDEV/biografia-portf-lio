// Animação das barras de progresso
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".bar-fill").forEach(bar => {
    const width = bar.style.width;
    bar.style.width = "0";
    setTimeout(() => {
      bar.style.width = width;
    }, 300);
  });

  // Alternar entre dark/light mode
  const toggleBtn = document.getElementById("theme-toggle");
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    toggleBtn.textContent = document.body.classList.contains("light-mode") ? "🌞" : "🌙";
  });
});
