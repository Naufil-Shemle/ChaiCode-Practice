const btn = document.getElementById("toggleButton");
btn.addEventListener("click", () => {
  const result = document.body.classList.toggle("dark");
  if (result) {
    btn.textContent = "Toggle Light Mode";
  } else {
    btn.textContent = "Toggle Dark Mode";
  }
});
