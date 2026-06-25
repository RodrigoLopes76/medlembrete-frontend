// src/components/Cabecalho.jsx

import { useAuth } from '../context/AuthContext';

export function Cabecalho() {
  const { usuario, sair } = useAuth();

  return (
    <header className="cabecalho">
      <div className="cabecalho-marca">
        <span className="cabecalho-marca-icone">+</span>
        <h1>MedLembrete</h1>
      </div>
      {usuario && (
        <div className="cabecalho-usuario">
          <span>Olá, {usuario.nome.split(' ')[0]}</span>
          <button className="botao botao-secundario" onClick={sair}>
            Sair
          </button>
        </div>
      )}
    </header>
  );
}
