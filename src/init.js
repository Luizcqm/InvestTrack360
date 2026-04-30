// init.js — responsável por inicialização e estado global

// Estado global da aplicação
export const AppState = {
  cotacoes: {},
  userData: {},
  firestoreReady: false,
};

// Função para carregar dados do localStorage
export function loadLocalCache() {
  try {
    const cache = localStorage.getItem("investtrack-cache");
    if (cache) {
      AppState.userData = JSON.parse(cache);
      console.log("Cache carregado do localStorage");
    }
  } catch (err) {
    console.error("Erro ao carregar cache:", err);
  }
}

// Função para salvar dados no localStorage
export function saveLocalCache() {
  try {
    localStorage.setItem("investtrack-cache", JSON.stringify(AppState.userData));
    console.log("Cache salvo no localStorage");
  } catch (err) {
    console.error("Erro ao salvar cache:", err);
  }
}

// Inicialização principal
export function initApp() {
  console.log("Inicializando InvestTrack360...");
  loadLocalCache();
  // Aqui você pode chamar funções de cotação, migração, etc.
}
