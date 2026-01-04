function endGame() {
  clearTimeout(timer);

  let best = localStorage.getItem("bestScore") || 0;
  if (score > best) {
    localStorage.setItem("bestScore", score);
  }

  localStorage.setItem("lastScore", score);

  window.location.href = "score.html";
}
