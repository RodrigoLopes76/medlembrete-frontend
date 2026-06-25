# Frontend Web - MedLembrete

Interface web para cadastrar e gerenciar os medicamentos. Esta é a parte
que **você** (cuidador) usa para lançar os remédios e horários; o app
mobile (Fase 3) vai ler esses dados para disparar as notificações.

## Como rodar

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Confirme que o backend está rodando em `http://localhost:3000`
   (veja o README da pasta `backend`).

3. Inicie o frontend:
   ```bash
   npm run dev
   ```

4. Abra `http://localhost:5173` no navegador.

## O que você pode fazer

- Criar uma conta e entrar
- Cadastrar um medicamento com nome, dosagem, um ou mais horários e observações
- Editar ou remover um medicamento já cadastrado
- Ver todos os medicamentos organizados em cartões, com os horários em
  destaque (as "pílulas" coloridas)

## Estrutura de pastas

```
frontend/
├── src/
│   ├── components/
│   │   ├── Cabecalho.jsx              # barra superior com nome do usuário
│   │   ├── CartaoMedicamento.jsx       # cartão de cada medicamento
│   │   ├── FormularioMedicamento.jsx   # formulário de criar/editar
│   │   └── PilulaHorario.jsx           # etiqueta visual de cada horário
│   ├── context/
│   │   └── AuthContext.jsx            # guarda quem está logado
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Cadastro.jsx
│   │   └── Painel.jsx                 # tela principal, lista os medicamentos
│   ├── services/
│   │   └── api.js                     # todas as chamadas para o backend
│   ├── App.jsx                        # rotas da aplicação
│   ├── index.css                      # estilos e paleta de cores
│   └── main.jsx
├── .env                                # endereço do backend
└── package.json
```

## Sobre o design

A interface usa uma paleta verde-sálvia e creme, fugindo do azul
genérico de "site de hospital". Os horários de cada medicamento aparecem
como pequenas pílulas em terracota — uma referência visual direta a um
porta-comprimidos organizado, que é a metáfora central do projeto.

## Próximos passos (Fase 3)

Criar o app mobile que vai ler esses medicamentos cadastrados e disparar
as notificações locais no celular do idoso, nos horários certos.
