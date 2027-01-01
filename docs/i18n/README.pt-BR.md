# Markdown Task Manager

[English](../../README.md) · [简体中文](README.zh.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · **Português (Brasil)** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Русский](README.ru.md)

Um gerenciador de tarefas para o [Obsidian](https://obsidian.md) que usa as caixas de seleção que você já tem. Ele reúne cada `- [ ]` do seu cofre em listas e um calendário, e avisa quando você planejou mais do que cabe em um dia.

Tudo fica na própria linha da tarefa. Não há banco de dados nem uma nota por tarefa, e a sintaxe do [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) e do Dataview continua válida.

[Guia de uso (em inglês)](../user-guide.md) · [Mudanças (em inglês)](../../CHANGELOG.md)

![](../images/today.png)

## Um planejamento que percebe quando o dia está cheio demais

- **Carga do dia**: Dê às tarefas uma estimativa (`~30m` ao adicionar) ou um bloco de tempo. Hoje, Em breve e o calendário mostram as horas planejadas de cada dia, em vermelho quando passam da sua capacidade diária. O que está atrasado conta para hoje.
- **Contador de adiamentos**: Quando uma tarefa de hoje ou atrasada vai para um dia posterior, o plugin conta. Depois de três vezes, ela aparece na lista **Travadas**.
- **Planejar meu dia**: Passe cartão a cartão pelas tarefas atrasadas, de hoje e sem data da caixa de entrada. As teclas `1`–`7` decidem. Nas travadas, ele pergunta qual é o menor primeiro passo.

![](../images/plan-day.png)

## Recursos

- Listas: Início, Caixa de entrada, Hoje, Em breve, Travadas, projetos, tags fixadas e árvore de tags
- Calendário de mês, semana e dia, com mouse e teclado
- Detalhes: datas, hora, estimativa, repetição, tags, descrição, subtarefas e comentários
- Qualquer nota pode ser um projeto, com ícone e cor próprios
- Listas atualizadas dentro de uma nota com o bloco `task-manager`
- Status personalizados e edição em grupo
- 10 idiomas, temas claro e escuro

![](../images/calendar-week.png)

## Instalação

Requer o Obsidian 1.8.7 ou mais recente.

- **BRAT:** execute **BRAT: Add a beta plugin for testing** e digite `187k/obsidian-md-task-manager`.
- **Manual:** baixe `main.js`, `manifest.json` e `styles.css` da [versão mais recente](https://github.com/187k/obsidian-md-task-manager/releases/latest) para `<cofre>/.obsidian/plugins/md-task-manager/`, recarregue o Obsidian e ative o plugin.

## Primeiros passos

1. Execute o comando **Abrir o gerenciador de tarefas**.
2. Nas configurações, escolha a nota da caixa de entrada e as pastas de projetos.
3. Defina a **Capacidade diária**: as horas que você realmente tem para tarefas.
4. Execute **Planejar meu dia**.

## Privacidade

O plugin funciona offline: sem acesso à rede, telemetria ou conta, e só acessa o seu cofre. Adiar uma tarefa atualiza o campo `[postponed:: n]` na linha dela; você pode desativar isso nas configurações.

## Licença

[MIT](../../LICENSE)
