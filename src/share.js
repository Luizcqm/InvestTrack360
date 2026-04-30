// share.js — responsável por tokens de compartilhamento e modo somente leitura

import { AppState } from "./init.js";

// Função para verificar se a URL contém um token de compartilhamento
export function checkShareMode() {
  const params = new URLSearchParams(window.location.search);
  const viewToken = params.get("view");

  if (viewToken) {
    AppState.shareToken = viewToken;
    AppState.readOnly = true;
    console.log("Modo somente leitura ativado com token:", viewToken);

    // Aqui você pode desabilitar botões ou inputs
    disableEditingUI();
  }
}

// Função para desabilitar elementos de edição na interface
function disableEditingUI() {
  const elements = document.querySelectorAll("button, input, textarea, select");
  elements.forEach(el => {
    el.disabled = true;
    el.style.opacity = "0.6";
  });
  console.log("Interface bloqueada para modo somente leitura");
}
