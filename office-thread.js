// Roda dentro do LibreOffice (WebAssembly): abre um arquivo e exporta em PDF.
// Baseado no exemplo do libre-convert (MIT) e na API do zetajs (MIT, allotropia).
const { zetajs } = globalThis.zetajsStore;
const css = zetajs.uno.com.sun.star;
const ctx = zetajs.getUnoComponentContext();
const desktop = css.frame.Desktop.create(ctx);
const port = zetajs.mainPort;

const FILTROS = { writer: 'writer_pdf_Export', calc: 'calc_pdf_Export', impress: 'impress_pdf_Export', draw: 'draw_pdf_Export' };
const prop = (Name, Value) => new css.beans.PropertyValue({ Name, Value });

port.onmessage = ({ data: job }) => {
  let doc = null;
  try {
    doc = desktop.loadComponentFromURL('file://' + job.from, '_blank', 0, [prop('Hidden', true), prop('ReadOnly', true)]);
    if (!doc) throw new Error('o LibreOffice não conseguiu abrir: o arquivo pode estar estragado ou com senha');
    const base = [prop('Overwrite', true), prop('FilterName', FILTROS[job.kind] || 'writer_pdf_Export')];
    let feito = false;
    if (job.pdfa) try { // PDF/A-2b (para arquivamento)
      const fd = new zetajs.Any(zetajs.type.sequence(zetajs.type.struct(css.beans.PropertyValue)), [prop('SelectPdfVersion', 2), prop('UseTaggedPDF', true)]);
      doc.storeToURL('file://' + job.to, [...base, prop('FilterData', fd)]); feito = 'pdfa';
    } catch (e) { console.warn('PDF/A não deu, exportando normal', e); }
    if (!feito) doc.storeToURL('file://' + job.to, base);
    port.postMessage({ id: job.id, pdfa: feito === 'pdfa' });
    return;
  } catch (e) {
    let msg = '';
    try { msg = zetajs.catchUnoException(e)?.Message || ''; } catch { }
    port.postMessage({ id: job.id, error: msg || (e && e.message) || 'o LibreOffice não conseguiu converter' });
  } finally {
    try { doc && doc.close(true); } catch { }
  }
};
port.postMessage({ ready: true });
