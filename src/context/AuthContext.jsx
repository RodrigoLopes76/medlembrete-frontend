// src/context/AuthContext.jsx
// Guarda quem está logado e disponibiliza isso para todo o app,
// sem precisar passar "usuario" manualmente de componente em componente.

import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const usuarioSalvo = localStorage.getItem('medlembrete_usuario');
    if (usuarioSalvo) {
      setUsuario(JSON.parse(usuarioSalvo));
    }
    setCarregando(false);
  }, []);

  async function entrar(email, senha) {
    const resposta = await api.login(email, senha);
    localStorage.setItem('medlembrete_token', resposta.token);
    localStorage.setItem('medlembrete_usuario', JSON.stringify(resposta.usuario));
    setUsuario(resposta.usuario);
  }

  async function registrar(nome, email, senha) {
    await api.cadastrar(nome, email, senha);
    await entrar(email, senha);
  }

  function sair() {
    localStorage.removeItem('medlembrete_token');
    localStorage.removeItem('medlembrete_usuario');
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, carregando, entrar, registrar, sair }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
