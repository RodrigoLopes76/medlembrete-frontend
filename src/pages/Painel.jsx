// src/pages/Painel.jsx
// Página principal: lista os medicamentos cadastrados e permite
// criar, editar e remover.

import { useEffect, useState } from 'react';
import { Cabecalho } from '../components/Cabecalho';
import { CartaoMedicamento } from '../components/CartaoMedicamento';
import { FormularioMedicamento } from '../components/FormularioMedicamento';
import { api } from '../services/api';

export function Painel() {
  const [medicamentos, setMedicamentos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [medicamentoEmEdicao, setMedicamentoEmEdicao] = useState(null);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    carregarMedicamentos();
  }, []);

  async function carregarMedicamentos() {
    setCarregando(true);
    setErro('');
    try {
      const lista = await api.listarMedicamentos();
      setMedicamentos(lista);
    } catch (erroCapturado) {
      setErro(erroCapturado.message);
    } finally {
      setCarregando(false);
    }
  }

  function abrirFormularioNovo() {
    setMedicamentoEmEdicao(null);
    setMostrarFormulario(true);
  }

  function abrirFormularioEdicao(medicamento) {
    setMedicamentoEmEdicao(medicamento);
    setMostrarFormulario(true);
  }

  function fecharFormulario() {
    setMostrarFormulario(false);
    setMedicamentoEmEdicao(null);
  }

  async function salvarMedicamento(dados) {
    setSalvando(true);
    try {
      if (medicamentoEmEdicao) {
        await api.editarMedicamento(medicamentoEmEdicao.id, dados);
      } else {
        await api.criarMedicamento(dados);
      }
      await carregarMedicamentos();
      fecharFormulario();
    } catch (erroCapturado) {
      setErro(erroCapturado.message);
    } finally {
      setSalvando(false);
    }
  }

  async function removerMedicamento(id) {
    const confirmar = window.confirm('Tem certeza que deseja remover este medicamento?');
    if (!confirmar) return;

    try {
      await api.removerMedicamento(id);
      setMedicamentos((anterior) => anterior.filter((m) => m.id !== id));
    } catch (erroCapturado) {
      setErro(erroCapturado.message);
    }
  }

  return (
    <div className="pagina-painel">
      <Cabecalho />

      <main className="conteudo-painel">
        <div className="conteudo-painel-cabecalho">
          <div>
            <h2>Medicamentos</h2>
            <p className="texto-suave">
              {medicamentos.length === 0
                ? 'Nenhum medicamento cadastrado ainda'
                : `${medicamentos.length} medicamento(s) cadastrado(s)`}
            </p>
          </div>
          <button className="botao botao-primario" onClick={abrirFormularioNovo}>
            + Novo medicamento
          </button>
        </div>

        {erro && <p className="erro-texto">{erro}</p>}

        {carregando && <p className="texto-suave">Carregando medicamentos...</p>}

        {!carregando && medicamentos.length === 0 && (
          <div className="estado-vazio">
            <p>Nenhum medicamento por aqui ainda.</p>
            <p className="texto-suave">Toque em "Novo medicamento" para cadastrar o primeiro.</p>
          </div>
        )}

        <div className="grade-medicamentos">
          {medicamentos.map((medicamento) => (
            <CartaoMedicamento
              key={medicamento.id}
              medicamento={medicamento}
              aoEditar={abrirFormularioEdicao}
              aoRemover={removerMedicamento}
            />
          ))}
        </div>
      </main>

      {mostrarFormulario && (
        <div className="sobreposicao" role="dialog" aria-modal="true">
          <div className="cartao-modal">
            <h2>{medicamentoEmEdicao ? 'Editar medicamento' : 'Novo medicamento'}</h2>
            <FormularioMedicamento
              medicamentoInicial={medicamentoEmEdicao}
              aoSalvar={salvarMedicamento}
              aoCancelar={fecharFormulario}
              salvando={salvando}
            />
          </div>
        </div>
      )}
    </div>
  );
}
