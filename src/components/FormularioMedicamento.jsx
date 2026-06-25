// src/components/FormularioMedicamento.jsx
// Formulário usado tanto para criar quanto para editar um medicamento.
// Permite adicionar vários horários (ex: 08:00, 14:00, 20:00).

import { useState } from 'react';

const medicamentoVazio = {
  nome: '',
  dosagem: '',
  horarios: [''],
  observacoes: '',
};

export function FormularioMedicamento({ medicamentoInicial, aoSalvar, aoCancelar, salvando }) {
  const [dados, setDados] = useState(medicamentoInicial || medicamentoVazio);
  const [erro, setErro] = useState('');

  function atualizarCampo(campo, valor) {
    setDados((anterior) => ({ ...anterior, [campo]: valor }));
  }

  function atualizarHorario(indice, valor) {
    const novosHorarios = [...dados.horarios];
    novosHorarios[indice] = valor;
    atualizarCampo('horarios', novosHorarios);
  }

  function adicionarHorario() {
    atualizarCampo('horarios', [...dados.horarios, '']);
  }

  function removerHorario(indice) {
    const novosHorarios = dados.horarios.filter((_, i) => i !== indice);
    atualizarCampo('horarios', novosHorarios.length > 0 ? novosHorarios : ['']);
  }

  function validarEEnviar(evento) {
    evento.preventDefault();
    setErro('');

    if (!dados.nome.trim()) {
      setErro('Informe o nome do medicamento.');
      return;
    }

    const horariosValidos = dados.horarios
      .map((h) => h.trim())
      .filter((h) => h.length > 0);

    if (horariosValidos.length === 0) {
      setErro('Informe ao menos um horário.');
      return;
    }

    const regexHorario = /^([01]\d|2[0-3]):([0-5]\d)$/;
    const horarioInvalido = horariosValidos.find((h) => !regexHorario.test(h));
    if (horarioInvalido) {
      setErro(`O horário "${horarioInvalido}" não é válido. Use o formato HH:MM, por exemplo 08:00.`);
      return;
    }

    aoSalvar({ ...dados, horarios: horariosValidos });
  }

  return (
    <form onSubmit={validarEEnviar} className="formulario-medicamento">
      <div className="campo">
        <label htmlFor="nome">Nome do medicamento</label>
        <input
          id="nome"
          type="text"
          value={dados.nome}
          onChange={(e) => atualizarCampo('nome', e.target.value)}
          placeholder="Ex: Losartana"
          autoFocus
        />
      </div>

      <div className="campo">
        <label htmlFor="dosagem">Dosagem (opcional)</label>
        <input
          id="dosagem"
          type="text"
          value={dados.dosagem}
          onChange={(e) => atualizarCampo('dosagem', e.target.value)}
          placeholder="Ex: 50mg, 1 comprimido"
        />
      </div>

      <div className="campo">
        <label>Horários</label>
        <div className="lista-horarios-formulario">
          {dados.horarios.map((horario, indice) => (
            <div key={indice} className="linha-horario-formulario">
              <input
                type="time"
                value={horario}
                onChange={(e) => atualizarHorario(indice, e.target.value)}
                aria-label={`Horário ${indice + 1}`}
              />
              {dados.horarios.length > 1 && (
                <button
                  type="button"
                  className="botao-icone botao-icone-perigo"
                  onClick={() => removerHorario(indice)}
                  aria-label="Remover este horário"
                >
                  Remover
                </button>
              )}
            </div>
          ))}
        </div>
        <button type="button" className="botao botao-secundario botao-adicionar-horario" onClick={adicionarHorario}>
          + Adicionar outro horário
        </button>
      </div>

      <div className="campo">
        <label htmlFor="observacoes">Observações (opcional)</label>
        <textarea
          id="observacoes"
          value={dados.observacoes}
          onChange={(e) => atualizarCampo('observacoes', e.target.value)}
          placeholder="Ex: Tomar com água, em jejum, etc."
          rows={3}
        />
      </div>

      {erro && <p className="erro-texto">{erro}</p>}

      <div className="formulario-acoes">
        <button type="button" className="botao botao-secundario" onClick={aoCancelar}>
          Cancelar
        </button>
        <button type="submit" className="botao botao-primario" disabled={salvando}>
          {salvando ? 'Salvando...' : 'Salvar medicamento'}
        </button>
      </div>
    </form>
  );
}
