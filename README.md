# Papelada

**Todas as ferramentas de PDF num lugar só, rodando dentro do seu navegador. Seu arquivo nunca é enviado para lugar nenhum.**

👉 **Use agora: https://gabrieldlara22.github.io/papelada/**

![Página inicial](docs/inicio.jpg)

A maioria dos sites de PDF funciona assim: você envia o seu documento para o servidor da empresa, espera, baixa o resultado. Se precisar de duas coisas (juntar *e* assinar *e* comprimir), repete tudo três vezes. E o seu contrato, RG ou holerite passou pelo computador de outra pessoa.

A Papelada faz o contrário: **leva as ferramentas até o arquivo**. Tudo acontece no seu computador ou celular. Dá para abrir a página, desligar a internet e continuar usando.

## O que dá para fazer (34 ferramentas)

| Organizar | Editar | Converter | Otimizar | Privacidade |
|---|---|---|---|---|
| Juntar PDFs | Assinar (desenhando) | Fotos para PDF, **inclusive HEIC do iPhone** | Comprimir **mantendo o texto selecionável** | **Tarja preta de verdade** |
| Dividir (cada página, a cada N, por intervalos) | **Rubricar todas as páginas** | PDF para imagens (até 300 dpi) | Preto e branco | **Proteger com senha** |
| Organizar arrastando | Escrever, marca-texto, corretivo, imagem | **PDF para Word (.docx)** | 2, 4 ou 6 páginas por folha | Remover senha |
| Girar, apagar, extrair, duplicar | Numerar páginas | **PDF para Excel (.xlsx)** | | Limpar dados escondidos (metadados) |
| **Achar e tirar páginas em branco** | Marca d'água (inclusive em mosaico) | **OCR: PDF escaneado vira pesquisável** | | |
| **Procurar texto entre as páginas** | **Preencher formulários** | Tirar as imagens do PDF (qualidade original) | | |
| **Comparar duas versões** (palavra por palavra) | Recortar margens (automático) | PDF para texto | | |
| | **Assinatura digitada** em letra cursiva | **Word para PDF** (texto continua pesquisável) | | |
| | **Carimbos** (PAGO, APROVADO, RECEBIDO + data), ✓ / ✗, data de hoje | **Excel para PDF** (uma aba vira páginas) | | |

No celular, o botão **Enviar** manda o PDF pronto direto para o WhatsApp, e-mail etc.

E o principal: **você combina tudo de uma vez**. Junta três arquivos, gira, apaga uma página, assina, numera, comprime, e baixa uma vez só.

![Área de trabalho](docs/area-de-trabalho.jpg)

## Diferenças que importam

- **Tarja que esconde mesmo.** Muitos programas só desenham um retângulo preto por cima, e o texto continua lá embaixo (dá para copiar). Aqui a página tarjada é refeita do zero e o que estava embaixo deixa de existir no arquivo.
- **Compressão que não estraga o PDF.** Só as fotos e escaneamentos de dentro do PDF são recomprimidos, com o **mozjpeg** (o mesmo compressor do Squoosh, do Google). O texto continua texto: num relatório de teste, 688 KB viraram 85 KB e o texto continuou copiável.
- **Ctrl+Z em tudo.** Errou? Desfaz. Fechou a aba sem querer? Ao voltar, aparece "Continuar de onde parou" (salvo só no seu navegador).
- **PDF limpo.** O arquivo final não carrega autor, programa nem histórico do original.
- **Sem limite, sem cadastro, sem anúncio.** Funciona offline e pode ser instalado como aplicativo.
- **Atalhos:** `Ctrl+K` abre a paleta de comandos, `R` gira, `D` duplica, `Del` apaga, `Ctrl+F` procura, `Ctrl+S` baixa.

![Editor de página](docs/editor.jpg)

## Como funciona por dentro

É um único `index.html`, sem servidor, sem build. As bibliotecas são carregadas sob demanda (a do OCR, por exemplo, só é baixada se você usar o OCR):

| Projeto | Para quê |
|---|---|
| [pdf-lib](https://github.com/Hopding/pdf-lib) | montar o PDF final, formulários, metadados |
| [PDF.js](https://github.com/mozilla/pdf.js) (Mozilla) | desenhar as páginas, ler o texto e o layout |
| [Tesseract.js](https://github.com/naptha/tesseract.js) | OCR em português |
| [jSquash / mozjpeg](https://github.com/jamsinclair/jSquash) | compressão de imagem em WebAssembly |
| [docx](https://github.com/dolanmiu/docx) | gerar o arquivo do Word |
| [SheetJS](https://github.com/SheetJS/sheetjs) | gerar a planilha do Excel |
| [heic-to](https://github.com/hoppergee/heic-to) (libheif) | abrir fotos HEIC do iPhone |
| [jsdiff](https://github.com/kpdecker/jsdiff) | comparar versões |
| [docx-preview](https://github.com/VolodymyrBaydalka/docxjs) | desenhar documentos do Word |
| [snapdom](https://github.com/zumerlab/snapdom) | transformar o documento desenhado em imagem de alta resolução |
| [pdf-encrypt-lite](https://github.com/smither777/pdfsmaller-pdfencryptlite) | proteger com senha |

Algumas partes feitas à mão:
- a geometria que mantém textos e assinaturas no lugar certo mesmo em páginas giradas ou recortadas;
- o leitor de layout que transforma linhas soltas em parágrafos, títulos e colunas de tabela (para o Word e o Excel);
- a detecção de página em branco e o recorte automático de margens;
- o gravador de `.zip`;
- o arrastar-e-soltar que funciona com mouse e com o dedo.

## Rodar localmente

```bash
git clone https://github.com/GabrielDlara22/papelada
cd papelada
python -m http.server 8000
# abra http://localhost:8000
```

## Licença

MIT. As bibliotecas usadas têm as próprias licenças (MIT, Apache-2.0, BSD).
