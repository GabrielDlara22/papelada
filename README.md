# Papelada

**Todas as ferramentas de PDF num lugar só, rodando dentro do seu navegador. Seu arquivo nunca é enviado para lugar nenhum.**

👉 **Use agora: https://gabrieldlara22.github.io/papelada/**

![Página inicial](docs/inicio.jpg)

A maioria dos sites de PDF funciona assim: você envia o seu documento para o servidor da empresa, espera e baixa o resultado. Se precisar de duas coisas (juntar *e* assinar *e* comprimir), repete tudo três vezes. E o seu contrato, RG ou holerite passou pelo computador de outra pessoa.

A Papelada faz o contrário: **leva as ferramentas até o arquivo**. Tudo acontece no seu computador ou celular. Dá para abrir a página, desligar a internet e continuar usando.

## O que dá para fazer (43 ferramentas)

| Organizar | Editar | Converter | Otimizar | Privacidade |
|---|---|---|---|---|
| Juntar PDFs | Assinar (desenhando ou **digitando em letra cursiva**) | **Word para PDF** (até .doc antigo, .odt, .rtf) | Comprimir **mantendo o texto selecionável** | **Assinatura digital com certificado A1 (ICP-Brasil)** |
| Dividir (cada página, a cada N, por intervalos) | **Editar o texto que já está no PDF** | **PowerPoint para PDF** (até .ppt antigo) | **Vários PDFs de uma vez** (vira um .zip) | **Tarja preta de verdade** |
| Organizar arrastando | **Rubricar todas as páginas** | **Excel para PDF** | Preto e branco | **Proteger com senha** |
| Girar, apagar, extrair, duplicar | **Carimbos** (PAGO, APROVADO, RECEBIDO + data), ✓ / ✗, data de hoje | Fotos para PDF, **inclusive HEIC do iPhone** | 2, 4 ou 6 páginas por folha | Remover senha |
| **Achar e tirar páginas em branco** | Escrever, marca-texto, corretivo, imagem | **PDF para Word (.docx)** e **para Excel (.xlsx)** | | Limpar dados escondidos (metadados) |
| **Procurar texto entre as páginas** | Numerar páginas, marca d'água | **OCR: PDF escaneado vira pesquisável** (até página de lado) | | |
| **Comparar duas versões** (palavra por palavra) | **Preencher formulários**, recortar margens | PDF para imagens, tirar as imagens, PDF para texto | | |
| | **Criar formulários** (campos e caixinhas que qualquer um preenche) | **PDF/A para arquivar** (tribunais, órgãos públicos) | **Reparar PDF** que não abre | **Tarja automática (LGPD)** |
| | | **PDF para PowerPoint** (texto editável) | | **Verificar assinatura digital** |
| | | | | **Conferir boleto** (pega boleto adulterado) |

No celular, o botão **Enviar** manda o PDF pronto direto para o WhatsApp, o e-mail etc.

E o principal: **você combina tudo de uma vez**. Junta três arquivos, gira, apaga uma página, assina, numera, comprime e baixa uma vez só.

![Área de trabalho](docs/area-de-trabalho.jpg)

## Diferenças que importam

- **Tarja automática para a LGPD.** Acha sozinho CPF, CNPJ, RG, e-mail, telefone, cartão e PIS no documento inteiro, **confere os dígitos verificadores** (não tarja número qualquer), mostra a lista para você revisar e tarja de verdade.
- **Conferir boleto antes de pagar.** Lê a linha digitável, confere todos os dígitos e mostra banco, valor e vencimento. Avisa se o código manda o dinheiro para um banco que não está escrito no boleto (o golpe do boleto adulterado), ou se o valor e a data não batem com o impresso. A conta foi conferida contra outra biblioteca brasileira de validação em centenas de códigos.
- **Verificar assinatura digital sem enviar o arquivo.** Diz quem assinou, quando, com qual certificado (marca ICP-Brasil) e se o PDF foi mexido depois. Confere a matemática de assinaturas RSA e ECDSA; testado com PDFs assinados pelo pyHanko.
- **Reparar PDF.** Recupera arquivo com lixo no começo, índice corrompido ou download cortado pela metade (reconstrói o índice com as páginas que sobraram) e diz com franqueza o que não tinha como voltar.
- **PDF para Word e PowerPoint que entendem o layout.** Artigos em duas colunas saem na ordem certa de leitura, e tabelas viram **tabelas de verdade** no Word. No PowerPoint, o fundo de cada slide vira imagem e o texto fica editável por cima, com fonte e cor parecidas com as originais.
- **Assinatura com validade jurídica.** Com o seu certificado digital A1 (.pfx), o PDF sai assinado no padrão **PAdES** (ICP-Brasil), com selo visível. Qualquer alteração depois da assinatura é detectada. O certificado e a senha não saem do navegador. Conferido com OpenSSL e pyHanko; dá para validar em validar.iti.gov.br.
- **Editar o texto original de verdade, por parágrafo.** Clique num parágrafo e reescreva: as linhas se reorganizam sozinhas, com a **mesma fonte e a mesma cor** do original (lidas do próprio arquivo). Se o texto novo não couber, o botão "Encaixar" ajusta. Testado em PDFs reais do acervo de testes do PDF.js. O texto antigo é **removido dos comandos da página**, e não só coberto: ninguém consegue copiar nem achar na busca o valor que você trocou. O resto da página continua texto.
- **Tarja que esconde mesmo.** Muitos programas só desenham um retângulo preto por cima, e o texto continua lá embaixo (dá para copiar). Aqui a página tarjada é refeita do zero e o que estava embaixo deixa de existir no arquivo.
- **O LibreOffice inteiro rodando no navegador.** Word, Excel e PowerPoint (inclusive .doc e .ppt antigos) são convertidos pelo próprio LibreOffice compilado para WebAssembly ([ZetaOffice](https://zetaoffice.net)), com a fidelidade de um programa de escritório e opção de **PDF/A-2b**. São ~50 MB baixados uma vez e guardados. Onde ele não roda (Safari, celular fraco), entra o conversor rápido:
- **Word, PowerPoint e Excel para PDF com texto de verdade.** O fundo (tabelas, imagens, gráficos) vira imagem e o texto é escrito por cima como texto vetorial, com fontes de mesma medida das do Office (Carlito, Caladea, Arimo, Tinos, Cousine). O documento fica igual mesmo em quem não tem Office, nítido em qualquer zoom, e leve: um .docx de 4 páginas virou um PDF de 104 KB.
- **Compressão que não estraga o PDF.** Só as fotos e escaneamentos de dentro do PDF são recomprimidos, com o **mozjpeg** (o mesmo compressor do Squoosh, do Google). O texto continua texto: num relatório de teste, 688 KB viraram 85 KB e o texto continuou copiável.
- **OCR que endireita e limpa sozinho.** Lê em 300 dpi, tira sombra e iluminação desigual de foto de celular antes de ler (numa foto ruim de teste, o acerto foi de 33% para 96%), endireita página de lado e pula as páginas que já têm texto, para a busca não achar tudo em dobro.
- **Ctrl+Z em tudo.** Errou? Desfaz. Fechou a aba sem querer? Ao voltar, aparece "Continuar de onde parou" (salvo só no seu navegador).
- **Aguenta arquivo grande.** Testado com 300 páginas (abre em 0,3 s) e com um escaneado de 51 MB / 150 páginas. As miniaturas longe da tela são descartadas para não pesar no celular.
- **Sem limite, sem cadastro, sem anúncio.** Funciona offline e pode ser instalado como aplicativo.
- **Atalhos:** `Ctrl+K` abre a paleta de comandos, `R` gira, `D` duplica, `Del` apaga, `Ctrl+F` procura, `Ctrl+S` baixa.

![Editor de página](docs/editor.jpg)

## Como funciona por dentro

É um único `index.html`, sem servidor, sem build. As bibliotecas são carregadas sob demanda (a do OCR, por exemplo, só é baixada se você usar o OCR):

| Projeto | Para quê |
|---|---|
| [PptxGenJS](https://github.com/gitbrent/PptxGenJS) | gerar o PowerPoint |
| [pdf-lib](https://github.com/Hopding/pdf-lib) | montar o PDF final, criar e preencher formulários, metadados |
| [ZetaOffice](https://zetaoffice.net) + [zetajs](https://github.com/allotropia/zetajs) | LibreOffice em WebAssembly: .doc, .ppt, .odt, PDF/A |
| [PDF.js](https://github.com/mozilla/pdf.js) (Mozilla) | desenhar as páginas, ler o texto e o layout |
| [Tesseract.js](https://github.com/naptha/tesseract.js) | OCR em português |
| [jSquash / mozjpeg](https://github.com/jamsinclair/jSquash) | compressão de imagem em WebAssembly |
| [node-forge](https://github.com/digitalbazaar/forge) | ler o certificado A1 e gerar a assinatura CMS |
| [docx-preview](https://github.com/VolodymyrBaydalka/docxjs) | desenhar documentos do Word |
| [pptx-renderer](https://github.com/aiden0z/pptx-renderer) | desenhar slides do PowerPoint, com gráficos |
| [snapdom](https://github.com/zumerlab/snapdom) | fotografar o fundo do documento desenhado |
| [fontkit](https://github.com/foliojs/fontkit) + [Fontsource](https://fontsource.org) | embutir as fontes compatíveis com as do Office |
| [docx](https://github.com/dolanmiu/docx) | gerar o arquivo do Word |
| [SheetJS](https://github.com/SheetJS/sheetjs) | ler e gerar planilhas |
| [heic-to](https://github.com/hoppergee/heic-to) (libheif) | abrir fotos HEIC do iPhone |
| [jsdiff](https://github.com/kpdecker/jsdiff) | comparar versões |
| [pdf-encrypt-lite](https://github.com/smither777/pdfsmaller-pdfencryptlite) | proteger com senha |

Algumas partes feitas à mão:
- a assinatura **PAdES** (CMS com `signingCertificateV2`, ByteRange e selo visível);
- o leitor de comandos de página que acompanha as matrizes de texto para apagar só as linhas editadas;
- o agrupador de linhas em parágrafos, a identificação da fonte e a leitura da cor do texto;
- o tratamento de imagem para o OCR (fundo estimado, normalização e contraste);
- a geometria que mantém textos e assinaturas no lugar certo mesmo em páginas giradas ou recortadas;
- o leitor de layout que transforma linhas soltas em parágrafos, títulos e colunas de tabela (para o Word e o Excel);
- a detecção de página em branco, de página de lado (OCR) e o recorte automático de margens;
- o gravador de `.zip` e o arrastar-e-soltar que funciona com mouse e com o dedo.

## Rodar localmente

```bash
git clone https://github.com/GabrielDlara22/papelada
cd papelada
python -m http.server 8000
# abra http://localhost:8000
```

## Licença

MIT. As bibliotecas usadas têm as próprias licenças (MIT, Apache-2.0, BSD).
