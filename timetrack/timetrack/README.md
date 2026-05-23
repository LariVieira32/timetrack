# TimeTrack — Protótipo Power Apps

Protótipo interativo de controle de atividades e apontamento de horas,
desenhado como referência de UX/UI para implementação no Microsoft Power Apps
com integração ao Microsoft 365.

## Como abrir

Basta abrir o arquivo `index.html` diretamente no navegador — não precisa
de servidor, build ou instalação.

```
timetrack/index.html  →  clique duplo ou arraste para o Chrome/Edge/Firefox
```

## Telas disponíveis

| Tela         | Descrição                                                     |
|--------------|---------------------------------------------------------------|
| Início       | KPIs do dia, lista de atividades de hoje e concluídas        |
| Atividades   | Todas as atividades com busca e filtro por status            |
| Horas        | Apontamento diário com sugestão automática por origem        |
| Aprovações   | Visão do gestor para aprovar, reprovar ou solicitar ajuste   |
| Nova         | Formulário para criar atividade manualmente                  |
| Perfil       | Dados do usuário e status das integrações M365               |
| Detalhe      | Detalhes completos de cada atividade (aberto pelo card)      |

## Integrações simuladas

- **Outlook Calendar** — duração de reuniões vira sugestão de horas
- **Microsoft Planner** — tarefas importadas como atividades
- **Azure DevOps** — work items e bugs sincronizados
- **Microsoft Teams** — mensagens sinalizadas capturadas como tarefas

## Estrutura de arquivos

```
timetrack/
├── index.html       ← app completo (todas as telas)
├── css/
│   └── styles.css   ← design system + componentes
├── js/
│   └── app.js       ← dados, lógica, navegação
└── README.md
```

## Próximos passos para o Power Apps

1. Criar tabelas no Dataverse com o schema documentado
2. Replicar cada tela como Screen no Canvas App
3. Substituir dados simulados pelos conectores reais (Graph API)
4. Configurar fluxos Power Automate para sincronização e notificações
