# Vasco Oliveira — Fisioterapia e Osteopatia

Site profissional em português e inglês, alojado gratuitamente no GitHub Pages.

Este guia foi escrito para quem nunca programou. Tudo o que aqui se explica faz-se
no próprio site do GitHub, no browser, sem instalar nada.

**Índice**

1. [Como funciona](#1-como-funciona)
2. [Como editar um ficheiro](#2-como-editar-um-ficheiro)
3. [Onde está cada coisa](#3-onde-está-cada-coisa)
4. [Alterar textos e contactos](#4-alterar-textos-e-contactos)
5. [Campos ainda por preencher](#5-campos-ainda-por-preencher)
6. [Substituir fotografias](#6-substituir-fotografias)
7. [Preencher a morada do consultório](#7-preencher-a-morada-do-consultório)
8. [Mudar o número de WhatsApp](#8-mudar-o-número-de-whatsapp)
9. [Zonas de domicílio e linha de Belém](#9-zonas-de-domicílio-e-linha-de-belém)
10. [Acrescentar um artigo](#10-acrescentar-um-artigo)
11. [Avaliações do Google, estatísticas e cookies](#11-avaliações-do-google-estatísticas-e-cookies)
12. [Mudar o nome do repositório (endereço base)](#12-mudar-o-nome-do-repositório-endereço-base)
13. [Ligar um domínio .pt](#13-ligar-um-domínio-pt)
14. [Publicar alterações](#14-publicar-alterações)
15. [Regras a manter ao escrever](#15-regras-a-manter-ao-escrever)
16. [Notas técnicas](#16-notas-técnicas)

---

## 1. Como funciona

- O site é feito de ficheiros de texto guardados neste repositório.
- Sempre que guarda uma alteração (**Commit changes**), o GitHub volta a construir o
  site e publica-o sozinho, em um ou dois minutos.
- Os dados que mudam com o tempo (contactos, morada, zonas, preços, fotografias) estão
  todos num único ficheiro: **`_data/configuracao.yml`**.
- Um campo vazio (`""`) nunca aparece no site: o bloco ou a pergunta correspondente
  fica simplesmente oculto. Não é preciso apagar mais nada.

## 2. Como editar um ficheiro

1. Entre no GitHub com a sua conta e abra este repositório.
2. Clique na pasta e depois no ficheiro que quer alterar (por exemplo `_data`, depois
   `configuracao.yml`).
3. Clique no **lápis** (Edit this file), no canto superior direito do ficheiro.
4. Faça a alteração.
5. Clique no botão verde **Commit changes…** e, na janela que abre, outra vez em
   **Commit changes**.

Três cuidados, válidos para todos os ficheiros que terminam em `.yml`:

- Altere **só o que está entre aspas**, à direita dos dois pontos.
- **Mantenha as aspas** e os **espaços no início de cada linha** tal como estão.
- As linhas que começam por `#` são explicações. Pode lê-las, mas não precisa de as alterar.

Se algo correr mal, nada se perde: o GitHub guarda todas as versões anteriores
(ver [Publicar alterações](#14-publicar-alterações)).

## 3. Onde está cada coisa

| O que quer mudar | Ficheiro |
| --- | --- |
| Contactos, morada, zonas, preços, duração, condições, diploma, ERS, Livro de Reclamações, texto alternativo das fotografias | `_data/configuracao.yml` |
| Textos em português (títulos, parágrafos, áreas, perguntas frequentes) | `_data/pt.yml` |
| Textos em inglês | `_data/en.yml` |
| Fotografias | pasta `assets/img/` |
| Artigos | pasta `artigos/` (inglês: `artigos/en/`) |
| Widget de avaliações do Google | `_includes/widget-avaliacoes.html` |
| Política de privacidade | `pages/pt/privacy.md` e `pages/en/privacy.md` |

Os restantes ficheiros são a estrutura do site e não precisam de ser abertos.

## 4. Alterar textos e contactos

**Contactos** (WhatsApp, email, Instagram, ligação das avaliações do Google): estão na
secção 1 de `_data/configuracao.yml`. Altera-se num só sítio e muda em todas as páginas.

**Textos das páginas**: estão em `_data/pt.yml` (português) e `_data/en.yml` (inglês),
organizados pela ordem das páginas: página inicial, Sobre Mim, Áreas de Intervenção,
Domicílio, Abordagem Clínica, Perguntas Frequentes, Contactos e rodapé. Para encontrar
uma frase, use a pesquisa do browser (Ctrl+F ou ⌘F) dentro do ficheiro.

Quando alterar um texto em português, faça a alteração equivalente em `_data/en.yml`,
para as duas versões dizerem o mesmo. A versão inglesa não deve acrescentar serviços nem
qualificações que não existam na portuguesa.

**Títulos e descrições para o Google**: estão no início de `pt.yml` e `en.yml`, em `seo`.
Cada página tem o seu `title` (título) e `description` (descrição).

## 5. Campos ainda por preencher

Estão todos em `_data/configuracao.yml`, assinalados com `✏️ PREENCHER`. Enquanto
estiverem vazios, o respetivo bloco não aparece no site.

- [ ] `email` — endereço de email (Contactos e rodapé)
- [ ] `morada_consultorio` — morada do consultório em Fernão Ferro
- [ ] `duracao_primeira_consulta` — duração da primeira consulta (PT e EN)
- [ ] `preco_primeira_consulta` — preço da primeira consulta (PT e EN)
- [ ] `pagamentos` — métodos de pagamento, recibos e seguros (PT e EN)
- [ ] `cancelamento` — cancelamento e reagendamento (PT e EN)
- [ ] `prescricao` — necessidade de prescrição médica (PT e EN)
- [ ] `material_domicilio` — material que leva ao domicílio (PT e EN)
- [ ] `preco_domicilio` — preço do domicílio e deslocação (PT e EN)
- [ ] `diploma_do` — confirmar a designação exata que consta no diploma
- [ ] `ers_registo` — número de registo na ERS (opcional)
- [ ] `livro_reclamacoes_url` — ligação do Livro de Reclamações (opcional)
- [ ] `google_analytics_id` — estatísticas de visita (opcional)
- [ ] Fotografias: sete dos oito espaços ainda não têm ficheiro (ver secção seguinte)
- [ ] Widget de avaliações do Google (opcional, ver secção 11)

Os campos com `pt:` e `en:` têm de ser escritos nas duas línguas. Se preencher só o
português, o bloco aparece na versão portuguesa e fica oculto na inglesa.

Cinco perguntas da página Perguntas Frequentes dependem destes campos e só aparecem
depois de preenchidos: duração da primeira consulta, pagamentos, cancelamento,
prescrição médica e custo de deslocação.

## 6. Substituir fotografias

O site tem oito espaços fixos para fotografias. Cada espaço corresponde a um **nome de
ficheiro** na pasta `assets/img/`. Basta carregar um ficheiro com o nome certo para a
fotografia aparecer no sítio certo; enquanto o ficheiro não existir, o site mostra uma
forma neutra no lugar da fotografia.

| Nome do ficheiro | Onde aparece | Orientação | Tamanho recomendado |
| --- | --- | --- | --- |
| `retrato-hero` | Topo da página inicial | Vertical | 1100 × 1400 px |
| `retrato-sobre-mim` | Topo de Sobre Mim (enquanto não existir, é usado o `retrato-hero`) | Vertical | 1100 × 1400 px |
| `terapia-manual` | Página inicial e Abordagem Clínica | Vertical | 1200 × 1500 px |
| `exercicio-terapeutico` | Abordagem Clínica | Vertical | 1200 × 1500 px |
| `avaliacao` | Página inicial e Sobre Mim (foto em consulta) | Horizontal | 1600 × 1200 px |
| `pormenor-maos` | Contactos | Vertical | 1200 × 1500 px |
| `domicilio-1` | Página Domicílio | Horizontal | 1600 × 1200 px |
| `domicilio-2` | Página Domicílio | Horizontal | 1600 × 1200 px |

**Formato e peso.** Use JPG (por exemplo `terapia-manual.jpg`). Também são aceites
`.webp` e `.png`. Mantenha cada ficheiro abaixo de cerca de 300 KB: antes de carregar,
reduza a fotografia para o tamanho da tabela e comprima-a (por exemplo em
[squoosh.app](https://squoosh.app), que funciona no browser). O site corta a imagem
para a proporção do espaço, por isso deixe alguma margem à volta do motivo principal.

**Como carregar.**

1. No computador, dê ao ficheiro exatamente o nome da tabela, em minúsculas e com
   hífenes (por exemplo `domicilio-1.jpg`).
2. No GitHub, abra a pasta `assets/img/`, clique em **Add file → Upload files**, arraste
   o ficheiro e clique em **Commit changes**.
3. Para trocar uma fotografia que já existe, carregue a nova com o mesmo nome: substitui
   a anterior. Se a nova tiver outra extensão (por exemplo `.webp` em vez de `.jpg`),
   apague a antiga, para não ficarem dois ficheiros com o mesmo nome.

**Texto alternativo.** Cada fotografia tem uma descrição curta, lida pelos leitores de
ecrã e pelo Google. Está em `_data/configuracao.yml`, na secção `fotografias`, em
português e em inglês. Atualize-a sempre que trocar a fotografia, descrevendo com
honestidade o que se vê na imagem.

**Regras.** Só fotografias reais suas. Sem fotografias geradas ou simuladas, sem
pacientes identificáveis sem autorização, e sem logótipos, sinalética ou moradas de
clínicas visíveis na imagem.

## 7. Preencher a morada do consultório

Em `_data/configuracao.yml`, secção 2, escreva a morada numa só linha:

```yaml
morada_consultorio: "Rua Exemplo, n.º 10, 2865-000 Fernão Ferro"
```

A partir daí, automaticamente:

- a morada aparece no cartão do consultório (página inicial e Contactos) e no rodapé;
- passa a constar dos dados que o Google lê sobre o site;
- a frase «A morada exata é indicada no momento da marcação.» deixa de aparecer.

Para voltar atrás, deixe o campo outra vez vazio (`""`).

## 8. Mudar o número de WhatsApp

Em `_data/configuracao.yml`, secção 1, altere os dois campos:

```yaml
whatsapp_numero: "351966676181"       # só algarismos, com o indicativo 351
whatsapp_visivel: "+351 966 676 181"  # como deve aparecer escrito
```

Todos os botões de WhatsApp do site são construídos a partir de `whatsapp_numero`.

As mensagens que aparecem já escritas quando alguém abre o WhatsApp estão no início de
`_data/pt.yml` e `_data/en.yml`, em `whatsapp`: `message` (marcação de consulta) e
`home_message` (usada na página Domicílio e nas perguntas frequentes sobre domicílio).

Depois de alterar, abra o site no telemóvel e toque num botão de WhatsApp para
confirmar que a conversa abre com o número certo.

## 9. Zonas de domicílio e linha de Belém

Em `_data/configuracao.yml`, secção 2:

- `zonas_domicilio` é a lista das zonas, **pela ordem em que aparecem**. As zonas com
  `destaque: true` aparecem em evidência. Para acrescentar uma zona, copie as três
  linhas de uma zona existente e altere o nome; para retirar, apague as três linhas.
  A lista é usada na página inicial, em Domicílio, em Contactos, nas perguntas
  frequentes, no rodapé e nos dados que o Google lê.
- `linha_belem` é a frase sobre Belém. Para a retirar do site, deixe `""` nas duas línguas.

## 10. Acrescentar um artigo

A secção «Artigos» já está preparada, mas fica oculta enquanto houver menos artigos
publicados do que o mínimo definido em `artigos_minimo` (valor atual: **3**). Abaixo
desse número, a página não aparece no menu, no rodapé nem no sitemap, e está marcada
para não ser indexada pelo Google. Quando o mínimo é atingido, «Artigos» passa a
aparecer sozinho no menu e no rodapé.

**Criar o ficheiro**

1. Abra `artigos/modelo-de-artigo.md`, clique em **Raw** e copie todo o texto.
2. Volte à pasta `artigos/` e clique em **Add file → Create new file**.
3. Dê um nome ao ficheiro, só com minúsculas, algarismos e hífenes, terminado em `.md`.
   O nome passa a ser o endereço: `dor-lombar.md` fica em `/artigos/dor-lombar/`.
4. Cole o texto copiado.

**Preencher o cabeçalho** (as linhas entre os dois `---`, no topo)

| Campo | O que escrever |
| --- | --- |
| `titulo` | Título do artigo |
| `data_publicacao` | Data de publicação, no formato `AAAA-MM-DD` |
| `data_revisao` | Data da última revisão, no mesmo formato |
| `resumo` | Uma frase que resume o artigo (aparece no índice e no Google) |
| `tema` | Tema, em poucas palavras |
| `idioma` | `pt` |
| `fontes` | Lista de fontes: `texto` (autores, título, publicação, ano) e `url` (ligação), se existir |
| `published` | `false` enquanto é rascunho, `true` para publicar |

Por baixo do cabeçalho, escreva o texto. Uma linha em branco separa parágrafos e
`## ` no início de uma linha cria um subtítulo. O título, as datas, o autor, as fontes,
a nota «Informação geral; não substitui avaliação individual» e o botão de WhatsApp são
acrescentados automaticamente.

**Publicar e confirmar**

1. Mude `published: false` para `published: true` e clique em **Commit changes**.
2. Espere um ou dois minutos e abra `/artigos/` no site (escreva o endereço à mão
   enquanto a secção ainda não estiver no menu). O artigo novo tem de aparecer na lista.
3. Abra o artigo e confirme o texto, as datas e as fontes.

**Artigos em inglês (opcional).** Ficam na pasta `artigos/en/`, a partir de
`artigos/en/article-template.md`, com `idioma: en`. Ao publicar o **primeiro** artigo em
inglês, abra também `artigos/en/index.html` e mude `published: false` para
`published: true`, para a página `/en/articles/` passar a existir. Se o mesmo artigo
existir nas duas línguas, indique em cada um o nome do ficheiro do outro, no campo
`traducao` (sem `.md`): é isso que liga as duas versões. Só publique em inglês textos
realmente escritos ou revistos em inglês.

**Regras de conteúdo.** Sem promessas de cura; sem alegações sobre doenças digestivas,
refluxo, crianças, grávidas ou medicação; sem testemunhos; sempre com fontes verificáveis.

## 11. Avaliações do Google, estatísticas e cookies

O site não usa cookies e não mostra aviso de cookies enquanto não houver nada que os exija.

- **Botão «Ver todas as avaliações no Google».** Já está ativo; a ligação é o campo
  `google_avaliacoes_url`.
- **Widget de avaliações (opcional).** Abra `_includes/widget-avaliacoes.html` e cole o
  código fornecido pelo serviço de widget por baixo da linha «COLAR POR BAIXO DESTA
  LINHA». O widget passa a aparecer na página inicial. Não escreva avaliações à mão.
- **Estatísticas de visita (opcional).** Preencha `google_analytics_id` com o
  identificador do Google Analytics (formato `G-XXXXXXXXXX`).

Ao ativar qualquer um dos dois, o site passa a mostrar sozinho o aviso de cookies, com
os botões «Recusar» e «Aceitar», a política de privacidade passa a mencionar o serviço,
e nada é carregado antes de o visitante aceitar.

## 12. Mudar o nome do repositório (endereço base)

O endereço base do site **não está escrito em nenhuma página**. O GitHub Pages indica-o
ao site em cada publicação, e todas as ligações, o `canonical`, o `hreflang`, as
etiquetas de partilha e o `sitemap.xml` são calculados a partir dele. Por isso, depois
de mudar o nome do repositório ou de ligar um domínio, não há endereços para corrigir.

Como o endereço gratuito é formado:

- Se o repositório se chamar `NOME-DA-CONTA.github.io`, o site fica em
  `https://NOME-DA-CONTA.github.io/`. É a situação atual.
- Com qualquer outro nome, o site fica em `https://NOME-DA-CONTA.github.io/NOME-DO-REPOSITORIO/`.
- A primeira parte do endereço é o nome da conta do GitHub. Só muda se mudar o nome da
  conta (**Settings** da conta → **Account** → **Change username**) e, a seguir, o nome
  do repositório para `NOVO-NOME.github.io`.

Para mudar o nome do repositório: **Settings → General → Repository name → Rename**.
Depois confirme, em **Settings → Pages**, o novo endereço do site. O endereço antigo
deixa de funcionar.

O único sítio onde o endereço base pode ser forçado à mão é o ficheiro `_config.yml`
(linhas `url` e `baseurl`, que estão desligadas de propósito). Em condições normais,
não é preciso tocar-lhes, nem mesmo com um domínio próprio.

## 13. Ligar um domínio .pt

Exemplo com o domínio `exemplo.pt`. Substitua pelo seu.

**1. No GitHub**

1. Abra **Settings → Pages**.
2. Em **Custom domain**, escreva `www.exemplo.pt` e clique em **Save**.
3. O GitHub cria sozinho, na raiz do repositório, um ficheiro chamado **`CNAME`** com o
   domínio lá dentro. Não o apague nem lhe mude o nome: é ele que liga o domínio ao site.

**2. No sítio onde registou o domínio** (zona DNS)

Crie estes registos:

| Tipo | Nome / Host | Valor |
| --- | --- | --- |
| `A` | `@` (ou em branco) | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `NOME-DA-CONTA.github.io` |

No registo `CNAME`, o valor é o endereço da conta, sem `https://` e sem o nome do
repositório. Se já existirem outros registos `A` ou `CNAME` para `@` ou `www`
(por exemplo uma página de estacionamento do registo), apague-os.

Com estes registos, `exemplo.pt` e `www.exemplo.pt` abrem ambos o site, e o primeiro é
encaminhado para o segundo.

**3. HTTPS**

1. Espere que os registos se propaguem. Costuma demorar minutos, mas pode chegar a 24 horas.
2. Volte a **Settings → Pages**. Quando aparecer «DNS check successful», assinale
   **Enforce HTTPS**. Se a opção ainda não estiver disponível, o certificado está a ser
   emitido: volte a tentar mais tarde.

**4. Confirmar**

Abra `https://www.exemplo.pt` e `https://www.exemplo.pt/en/`. Os valores dos registos
acima são os indicados pelo GitHub; se alguma vez mudarem, a referência é a
[documentação do GitHub Pages](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).

## 14. Publicar alterações

- **Publicar** é guardar: cada **Commit changes** no ramo `main` publica o site em um ou
  dois minutos.
- **Acompanhar.** No separador **Actions** do repositório, cada publicação aparece como
  «pages build and deployment». Um visto verde quer dizer que está publicado.
- **Se aparecer uma cruz vermelha**, o site continua no ar com a versão anterior. A
  causa mais comum é uma aspa apagada ou um espaço a menos no início de uma linha de um
  ficheiro `.yml`. Abra o ficheiro que alterou, corrija e guarde outra vez.
- **Voltar atrás.** Abra o ficheiro, clique em **History**, escolha a versão anterior e
  copie de lá o texto, ou peça ajuda a quem mantém o site.
- **Não vê a alteração?** Atualize a página com Ctrl+F5 (ou ⌘⇧R), ou abra-a numa janela
  privada: o browser guarda cópias das páginas durante alguns minutos.

A configuração da publicação está em **Settings → Pages → Build and deployment**:
«Deploy from a branch», ramo `main`, pasta `/ (root)`.

## 15. Regras a manter ao escrever

O site foi escrito com estas regras, que convém manter em qualquer texto novo, nas duas línguas:

- Nunca «osteopata» nem «consulta de osteopatia». Usar «técnicas osteopáticas» ou
  «formação em Osteopatia». Em inglês, nunca «osteopath».
- A cédula profissional refere-se sempre à Fisioterapia.
- A sigla «D.O.» só aparece na lista «Formação e registo» (campo `diploma_do`), com a
  entidade que atribuiu o título. Nunca a seguir ao nome, em títulos ou no rodapé.
- Sem promessas de cura nem de resultados garantidos.
- Sem alegações sobre doenças digestivas, refluxo, bebés, crianças, grávidas, medicação
  ou aconselhamento médico.
- Cefaleias e tonturas: nunca dizer que têm sempre origem cervical ou músculo-esquelética.
- Não apresentar como serviço: reabilitação vestibular, hidroterapia, fisioterapia
  respiratória, saúde pélvica ou reabilitação neurológica.
- As técnicas nunca são indicadas para todos: a escolha depende da avaliação.
- Sem nomes, logótipos ou moradas de clínicas. Sem testemunhos escritos, classificações
  ou número de avaliações.
- Sem moradas, horários, preços ou credenciais que não sejam reais: o que não se sabe
  fica vazio na configuração.

**Textos a validar.** Os textos clínicos das Áreas de Intervenção, da página Domicílio e
das respostas das Perguntas Frequentes foram redigidos a partir do briefing e devem ser
lidos e validados por si. A política de privacidade é um ponto de partida, não é
aconselhamento jurídico.

## 16. Notas técnicas

Para quem der apoio técnico ao site.

- Jekyll simples, construído pelo próprio GitHub Pages (sem Actions próprias, sem Node,
  sem plugins fora da gem `github-pages`). Todo o texto, os títulos, as descrições, o
  JSON-LD e o `hreflang` estão no HTML servido; o JavaScript só trata do menu em
  telemóvel, de abrir a pergunta indicada no endereço e do consentimento de cookies.
- `_data/routes.yml` liga cada página aos seus endereços em PT e EN; o menu, o seletor
  de língua, o `hreflang` e o `sitemap.xml` derivam daí. As páginas em `pages/pt/` e
  `pages/en/` só têm `layout`, `lang`, `page_id` e `permalink`.
- `_includes/vars.html` calcula as variáveis comuns (ligações de WhatsApp, campos
  vazios, zonas, estado da secção de artigos) e é incluído no início de cada layout.
- `url` e `baseurl` não estão definidos em `_config.yml`: o GitHub Pages preenche-os.
  Todas as ligações passam por `relative_url` ou `absolute_url`.
- Dados estruturados em `_includes/schema.html`: consultório e domicílio como dois
  serviços, zonas em `areaServed`, morada só quando preenchida, `FAQPage` na página de
  perguntas frequentes (só as perguntas visíveis) e `Article` nos artigos.
- Os artigos são páginas normais na pasta `artigos/` (valores por omissão em
  `_config.yml`), não uma coleção, para o endereço ser o nome do ficheiro.
- `assets/css/main.css` passa pelo Jekyll apenas para receber a largura a partir da qual
  o menu aparece numa linha (definida em `vars.html`, lida também por `main.js`).
- Tipos de letra (Fraunces e Figtree, SIL OFL) alojados em `assets/fonts/`. Nada é
  pedido a terceiros sem consentimento do visitante.

Pré-visualização local:

```bash
bundle install
bundle exec jekyll serve
```
