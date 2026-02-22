const text = "Agentic AI Engineer";
const typed = document.getElementById("typed");
let index = 0;

function typeEffect() {
  if (index < text.length) {
    typed.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 80);
  }
}

window.onload = typeEffect;
