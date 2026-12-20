# ExactsForms

Calculadora web de fórmulas de **Física e Matemática** criada para facilitar a resolução rápida de exercícios escolares diretamente pelo navegador.

> **Sobre a origem do projeto:** o ExactsForms foi um dos meus **primeiros projetos de desenvolvimento web**, desenvolvido em cerca de 3 dias (lançado em 28/06/2026) com apenas 6 meses de estudo em programação web. Todo o código em **HTML, CSS e JavaScript puro** foi **inteiramente feito à mão**, sem frameworks, bibliotecas prontas ou geração por IA.

## Fórmulas disponíveis

- **Cinemática:** Velocidade Média, Aceleração Média, Função Horária do Espaço (MU e MUV/"Sorvetão"), Velocidade no MUV e Equação de Torricelli.
- **Energia:** Energia Cinética, Energia Potencial Gravitacional e Energia Potencial Elástica.
- **Termologia:** Conversões entre Celsius, Fahrenheit e Kelvin, Capacidade Térmica e Calor Específico.
- **Matemática:** Função do 1º Grau, Função do 2º Grau (Bhaskara), Teorema de Pitágoras, Juros Simples e Juros Compostos.

## Estrutura

- `index.html` e páginas individuais para cada fórmula (além de `sobre.html`, `PF.html` e `contato.html`).
- `CSS/`: folha principal `base.css` e folhas específicas por página.
- `JS/`: scripts separados para o cálculo de cada fórmula.
- `images/`: logo, imagens ilustrativas das fórmulas e fontes locais.

## Como usar

1. Clone ou baixe o repositório.
2. Abra o arquivo `index.html` no navegador (ou utilize uma extensão como o Live Server).
3. Escolha a fórmula desejada, preencha os valores numéricos e clique em **Calcular!**.

## Correções aplicadas

Para publicação segura e compatibilidade com servidores Linux (como o GitHub Pages), esta versão inclui:
- Padronização de maiúsculas/minúsculas em `CSS/base.css` e no link para `Termo.html` em `index.html`.
- Correções matemáticas e de casos limites em `funcao2.js` (precedência de operadores, concavidade, `a = 0` e `Δ < 0`), `torriceli.js`, `sorvetao.js`, `juroscomposto.js`, `jurosimples.js`, `funcao1grau.js` e `pitagoras.js`.