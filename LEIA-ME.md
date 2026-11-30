# Scalator — página de vendas

Página de vendas de uma tela só para o Scalator (Triad Solutions), construída sobre o
`scalator-design-kit` v1. Estrutura copiada da página da VGL (`vgltreinamento.com.br/planilhadeescala`),
com a copy e a identidade visual do Scalator.

## Arquivos

| Caminho | O que é |
|---|---|
| `index.html` | A página inteira |
| `codigo/tokens.css` | Do kit, sem alteração |
| `codigo/scalator.css` | Do kit, sem alteração |
| `codigo/vendas.css` | **Escrito aqui.** Camada da landing, prefixo `ld-` |
| `fontes/` | Bricolage Grotesque e Instrument Sans, do kit |
| `marca/` | Logos SVG e favicon, do kit |
| `img/` | Prints das telas, dos mockups do kit |
| `_kit/` | O zip extraído. Não é publicado; pode apagar antes do deploy |

Para ver local: `python -m http.server 5193` nesta pasta.

## A oferta

Bloco único, sem planos por faixa: **R$ 119,90/mês**.

**Não há campo de cupom na landing.** Por decisão do Eduardo (30/11/2026), o cupom
**CLIENTEMAXIMUS** (que leva a R$ 99,99/mês) existe só na página de checkout.

**Why:** a landing é estática, então qualquer validação de cupom aqui rodaria no navegador de
quem acessa — dava para forçar o preço com desconto mexendo no JavaScript, e o código acabava
exposto no fonte. Tirando o campo daqui, o desconto passa a ser validado onde ele é confiável:
no provedor de pagamento.

**How to apply:** não reintroduzir cupom, desconto nem preço "de/por" nesta página. A landing
mostra um preço só, R$ 119,90, e manda para o checkout. Quem tiver o cupom digita lá.

### O que falta preencher

Um ponto só, marcado em âmbar na página (classe `.ld-tbd`), no rodapé do card de oferta:
**link de contratação, forma de pagamento e política de cancelamento**. Até 30/11/2026 ainda não
existia checkout.

Enquanto não houver, o botão `Assinar o Scalator` abre o e-mail com o assunto "Assinatura do
Scalator". Quando o checkout existir, troque só o `href` do `#btnAssinar`.

Se um dia quiser que "Ver planos" e os demais CTAs pulem direto para o checkout em vez de rolar
até o bloco de oferta, troque o `href` deles de `#planos` para a URL — mas aí a pessoa não vê
mais os entregáveis antes de pagar.

## Contato

`contato@grupomse.com` aparece em quatro lugares: na lista de entregáveis da oferta, abaixo do
botão de assinar, numa pergunta do FAQ e no rodapé. Para trocar, procure por `grupomse` no
`index.html`.

## Decisões tomadas

- **Sem prova social inventada.** O Scalator está em piloto interno e não tem clientes públicos, então
  não há depoimentos, número de clientes nem selo de avaliação. A credibilidade vem dos prints reais
  do produto e das referências legais citadas.
- **Sem garantia de 7 dias.** A página de referência oferece reembolso porque é um produto de
  R$ 47 na Hotmart. Aqui não existe política definida, então nada foi prometido. Se houver garantia,
  ela entra no rodapé do card de oferta.
- **Tema claro travado.** O `<html>` leva `data-theme="light"`, então a página não segue o tema
  escuro do sistema. As faixas escuras que restam (herói, oferta, rodapé) são a cor **noite** da
  marca, não o tema escuro — por isso continuam escuras de propósito.
- **Cinco pontos de compra**, todos em âmbar: botão no topo fixo, CTA grande no herói, faixa de
  chamada no meio da página (depois dos prints do produto), o botão do bloco de oferta (que mostra
  o preço) e a barra fixa no rodapé da tela. A barra some enquanto o herói ou o bloco de oferta
  estão visíveis, porque ali o CTA já está na tela, e sai da ordem de tabulação quando escondida.
- **Âmbar é a cor de comprar nesta página**, não o pinho. É a cor de maior contraste do kit e
  funciona nas quatro superfícies onde os CTAs caem: noite, paper, pinho-soft e surface. O texto é
  `--on-ambar` (#14201B), que dá 8,2:1 sobre o âmbar — bem acima do mínimo AA.
  **Ressalva:** no produto, âmbar significa atenção (lacuna de cobertura, alerta de jornada), e o
  painel do herói usa âmbar nesse sentido. Na landing a cor tem dois papéis ao mesmo tempo. Eles se
  distinguem pela forma — alerta é hachura e ícone pequeno, botão é pílula sólida e grande — mas se
  isso incomodar, é trocar `sc-btn-ambar` por `sc-btn-primary` nos cinco CTAs.
- **O CTA do herói pulsa três vezes** ao carregar (anel âmbar) e para. Desligado em
  `prefers-reduced-motion`.
- **A barra fixa é noite com borda âmbar**, não branca: branca sobre as faixas claras da página ela
  sumia.
- **O preço aparece em cinco lugares** (herói, faixa do meio, bloco de oferta, botão de assinar e
  barra fixa) e cada um tem id próprio: `heroPreco`, `ctabandPreco`, `precoAgora`, `btnPreco` e
  `barraPreco`. Ao mudar o valor, troque os cinco.
- **Voz da marca respeitada:** caixa de frase nos botões, sem exclamação, sem emoji, plural certo
  ("1 lacuna", "2 lacunas"), formato 24 h com travessão. O produto **sinaliza** risco, nunca afirma
  conformidade nem ilegalidade — isso está dito na seção de regras, no FAQ e no rodapé.
- **Azul não entra.** O brand do Scalator é pinho (`#0B6B58`) + âmbar + noite, não o Brand 2026 da
  Máximus.

## Base legal citada

A EC 141/2026 foi conferida: promulgada em 16/10/2026, jornada de 42 h e duas folgas a partir de
**16/12/2026**, e 40 h a partir de 16/12/2027. O contador de dias no bloco "O prazo" é calculado em
JavaScript a partir de 16/12/2026, então não envelhece sozinho — mas depois da virada ele some, e o
texto da seção precisa ser reescrito para o novo contexto (40 h em 2027).

Demais referências: Constituição art. 7º, XIII; CLT arts. 58, 59, 66, 67, 71 e 73;
Lei 10.101/2000, art. 6º. Todas estão apresentadas como valores padrão de exemplo, com o aviso de
que acordo e convenção coletiva podem alterá-las.
