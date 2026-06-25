// src/services/api.js
// Centraliza todas as chamadas para o backend.
// Assim, se a URL da API mudar, só precisa trocar em um lugar.

const URL_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function obterToken() {
  return localStorage.getItem('medlembrete_token');
}

async function requisitar(caminho, opcoes = {}) {
  const token = obterToken();

  const resposta = await fetch(`${URL_BASE}${caminho}`, {
    ...opcoes,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...opcoes.headers,
    },
  });

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    throw new Error(dados.erro || 'Algo deu errado. Tente novamente.');
  }

  return dados;
}

export const api = {
  cadastrar: (nome, email, senha) =>
    requisitar('/auth/cadastro', {
      method: 'POST',
      body: JSON.stringify({ nome, email, senha }),
    }),

  login: (email, senha) =>
    requisitar('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, senha }),
    }),

  listarMedicamentos: () => requisitar('/medicamentos'),

  criarMedicamento: (medicamento) =>
    requisitar('/medicamentos', {
      method: 'POST',
      body: JSON.stringify(medicamento),
    }),

  editarMedicamento: (id, medicamento) =>
    requisitar(`/medicamentos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(medicamento),
    }),

  removerMedicamento: (id) =>
    requisitar(`/medicamentos/${id}`, { method: 'DELETE' }),
};
