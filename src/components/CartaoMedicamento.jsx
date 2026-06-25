// src/components/CartaoMedicamento.jsx
// Mostra um medicamento cadastrado com seus horários, e ações de editar/remover.

import { PilulaHorario } from './PilulaHorario';

export function CartaoMedicamento({ medicamento, aoEditar, aoRemover }) {
  return (
    <div className="cartao-medicamento">
      <div className="cartao-medicamento-cabecalho">
        <div>
          <h3>{medicamento.nome}</h3>
          {medicamento.dosagem && (
            <p className="cartao-medicamento-dosagem">{medicamento.dosagem}</p>
          )}
        </div>
        <div className="cartao-medicamento-acoes">
          <button
            className="botao-icone"
            onClick={() => aoEditar(medicamento)}
            aria-label={`Editar ${medicamento.nome}`}
          >
            Editar
          </button>
          <button
            className="botao-icone botao-icone-perigo"
            onClick={() => aoRemover(medicamento.id)}
            aria-label={`Remover ${medicamento.nome}`}
          >
            Remover
          </button>
        </div>
      </div>

      <div className="cartao-medicamento-horarios">
        {medicamento.horarios.map((horario) => (
          <PilulaHorario key={horario} horario={horario} />
        ))}
      </div>

      {medicamento.observacoes && (
        <p className="cartao-medicamento-observacoes">{medicamento.observacoes}</p>
      )}
    </div>
  );
}
