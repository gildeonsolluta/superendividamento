import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

console.log("main.tsx carregado");

// Verifica se o elemento root existe
const rootElement = document.getElementById("root");
console.log("Elemento root encontrado:", rootElement);

if (!rootElement) {
  console.error("Elemento #root não encontrado!");
  document.body.innerHTML = '<div style="padding: 20px; color: red;"><h1>Erro: elemento #root não encontrado</h1></div>';
} else {
  console.log("Tentando renderizar App...");
  
  // Adiciona tratamento de erro
  try {
    const root = createRoot(rootElement);
    console.log("Root criado, renderizando App...");
    root.render(<App />);
    console.log("App renderizado com sucesso!");
  } catch (error) {
    console.error("Erro ao renderizar React:", error);
    rootElement.innerHTML = `
      <div style="padding: 20px; color: red; background: white;">
        <h1>Erro ao carregar a aplicação</h1>
        <p><strong>Erro:</strong> ${String(error)}</p>
        <p><strong>Stack:</strong> ${error instanceof Error ? error.stack : 'N/A'}</p>
        <p>Verifique o console para mais detalhes.</p>
      </div>
    `;
  }
}
