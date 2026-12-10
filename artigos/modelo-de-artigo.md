---
# ════════════════════════════════════════════════════════════════════
#  MODELO DE ARTIGO (rascunho: não aparece no site)
#
#  Para escrever um artigo novo:
#  1. Copie este ficheiro para a mesma pasta, com outro nome, só com
#     letras minúsculas, algarismos e hífenes, terminado em ".md".
#     O nome do ficheiro passa a ser o endereço do artigo:
#     "dor-lombar.md" fica em /artigos/dor-lombar/
#  2. Preencha o cabeçalho (as linhas entre os dois "---").
#  3. Escreva o texto por baixo do cabeçalho.
#  4. Quando estiver pronto, mude "published: false" para
#     "published: true" e guarde.
#
#  Regras de conteúdo para qualquer artigo: sem promessas de cura; sem
#  alegações sobre doenças digestivas, refluxo, crianças, grávidas ou
#  medicação; sem testemunhos; sempre com fontes verificáveis.
# ════════════════════════════════════════════════════════════════════

# Título do artigo. É o título da página e o que aparece no Google.
titulo: "Título do artigo"

# Data de publicação e data da última revisão, no formato AAAA-MM-DD.
data_publicacao: 2026-01-15
data_revisao: 2026-01-15

# Resumo numa só frase. Aparece no índice de artigos e no Google.
resumo: "Uma frase que resume o artigo."

# Tema do artigo, em poucas palavras.
tema: "Tema"

# Idioma: pt para português. Os artigos em inglês ficam na pasta artigos/en/.
idioma: pt

# Opcional: só quando existir o mesmo artigo em inglês. Escreva o nome do
# ficheiro inglês, sem ".md" (por exemplo "low-back-pain"), e retire o "#".
# traducao: "nome-do-ficheiro-em-ingles"

# Fontes, pela ordem em que devem aparecer no fim do artigo. Cada fonte tem
# "texto" (autores, título, publicação e ano) e, se existir, "url" (ligação).
# Para acrescentar uma fonte, copie as duas linhas de uma fonte existente.
fontes:
  - texto: "Apelido A, Apelido B. Título do estudo ou do documento. Nome da revista ou da entidade. Ano;volume(número):páginas."
    url: "https://doi.org/..."
  - texto: "Entidade. Título da norma ou da recomendação. Ano."
    url: "https://..."

# false = rascunho (não aparece no site). true = publicado.
published: false
---

Escreva aqui a introdução: um ou dois parágrafos que digam de que trata o artigo e para quem é útil. Deixe uma linha em branco entre parágrafos.

## Um subtítulo

Texto da secção. Cada subtítulo começa por dois cardinais e um espaço. O título do artigo, as datas, o tema, as fontes e a nota final «Informação geral; não substitui avaliação individual» são acrescentados automaticamente: não os escreva no texto.

## Outro subtítulo

Pode usar **negrito**, listas e ligações:

- primeiro ponto
- segundo ponto

Para indicar uma fonte no meio do texto, refira o seu número entre parênteses retos, pela ordem da lista de fontes do cabeçalho, por exemplo [1].
