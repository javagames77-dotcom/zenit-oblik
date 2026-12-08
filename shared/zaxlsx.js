// Зеніт-Авто · простий запис .xlsx у браузері, без бібліотек · v1.0
// ZAXlsx.save(fileName, { name, rows, cols, merges, freeze })
//   rows: масив рядків; клітинка — значення або { v, s: { b, sz, fill, color, num, al, wrap, border } }
//   cols: ширини колонок (символи); merges: ['A1:F1']; freeze: { row, col } — закріпити зверху / зліва
(function () {
  'use strict';
  const enc = new TextEncoder();
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const xe = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
  const colName = i => { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };

  // zip без стиснення (store) — Excel відкриває такі файли без проблем
  function zip(files) {
    const parts = [], cen = []; let off = 0;
    const u16 = n => [n & 255, (n >>> 8) & 255], u32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
    files.forEach(f => {
      const nm = enc.encode(f.name), data = enc.encode(f.data), c = crc32(data);
      const hd = [].concat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(c), u32(data.length), u32(data.length), u16(nm.length), u16(0));
      parts.push(new Uint8Array(hd), nm, data);
      cen.push({ nm, c, len: data.length, off });
      off += hd.length + nm.length + data.length;
    });
    let csz = 0;
    cen.forEach(x => {
      const hd = [].concat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(x.c), u32(x.len), u32(x.len), u16(x.nm.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(x.off));
      parts.push(new Uint8Array(hd), x.nm); csz += hd.length + x.nm.length;
    });
    parts.push(new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(cen.length), u16(cen.length), u32(csz), u32(off), u16(0))));
    return new Blob(parts, { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  function build(o) {
    const fonts = ['<font><sz val="10"/><name val="Arial"/></font>'], fills = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>'];
    const borders = ['<border><left/><right/><top/><bottom/><diagonal/></border>', '<border><left style="thin"><color rgb="FFD0D3D8"/></left><right style="thin"><color rgb="FFD0D3D8"/></right><top style="thin"><color rgb="FFD0D3D8"/></top><bottom style="thin"><color rgb="FFD0D3D8"/></bottom><diagonal/></border>'];
    const nums = [], xfs = ['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'], xfKey = { '': 0 };
    const idx = (arr, x) => { let i = arr.indexOf(x); if (i < 0) { arr.push(x); i = arr.length - 1; } return i; };
    const style = s => {
      if (!s) return 0;
      const k = JSON.stringify(s); if (xfKey[k] != null) return xfKey[k];
      const f = idx(fonts, `<font>${s.b ? '<b/>' : ''}<sz val="${s.sz || 10}"/>${s.color ? `<color rgb="FF${s.color}"/>` : ''}<name val="Arial"/></font>`);
      const fl = s.fill ? idx(fills, `<fill><patternFill patternType="solid"><fgColor rgb="FF${s.fill}"/><bgColor indexed="64"/></patternFill></fill>`) : 0;
      let nf = 0; if (s.num) { const j = nums.indexOf(s.num); nf = 164 + (j < 0 ? nums.push(s.num) - 1 : j); }
      const al = s.al || s.wrap ? `<alignment${s.al ? ` horizontal="${s.al}"` : ''} vertical="center"${s.wrap ? ' wrapText="1"' : ''}/>` : '';
      xfs.push(`<xf numFmtId="${nf}" fontId="${f}" fillId="${fl}" borderId="${s.border ? 1 : 0}" xfId="0" applyFont="1"${fl ? ' applyFill="1"' : ''}${nf ? ' applyNumberFormat="1"' : ''}${s.border ? ' applyBorder="1"' : ''}${al ? ' applyAlignment="1"' : ''}>${al}</xf>`);
      return (xfKey[k] = xfs.length - 1);
    };
    const rowsXml = o.rows.map((r, ri) => `<row r="${ri + 1}"${o.heights && o.heights[ri] ? ` ht="${o.heights[ri]}" customHeight="1"` : ''}>${(r || []).map((c, ci) => {
      if (c == null || c === '') return '';
      const cell = typeof c === 'object' ? c : { v: c }, ref = colName(ci) + (ri + 1), st = style(cell.s), sa = st ? ` s="${st}"` : '';
      if (cell.v == null || cell.v === '') return st ? `<c r="${ref}"${sa}/>` : '';
      return typeof cell.v === 'number' && isFinite(cell.v) ? `<c r="${ref}"${sa}><v>${cell.v}</v></c>` : `<c r="${ref}"${sa} t="inlineStr"><is><t xml:space="preserve">${xe(cell.v)}</t></is></c>`;
    }).join('')}</row>`).join('');
    const fr = o.freeze || {};
    const pane = fr.row || fr.col ? `<sheetViews><sheetView workbookViewId="0"><pane${fr.col ? ` xSplit="${fr.col}"` : ''}${fr.row ? ` ySplit="${fr.row}"` : ''} topLeftCell="${colName(fr.col || 0)}${(fr.row || 0) + 1}" activePane="${fr.row && fr.col ? 'bottomRight' : fr.row ? 'bottomLeft' : 'topRight'}" state="frozen"/></sheetView></sheetViews>` : '';
    const cols = o.cols && o.cols.length ? `<cols>${o.cols.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols>` : '';
    const merges = o.merges && o.merges.length ? `<mergeCells count="${o.merges.length}">${o.merges.map(m => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>` : '';
    const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>${pane}<sheetFormatPr defaultRowHeight="15"/>${cols}<sheetData>${rowsXml}</sheetData>${merges}<pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`;
    const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${nums.length ? `<numFmts count="${nums.length}">${nums.map((n, i) => `<numFmt numFmtId="${164 + i}" formatCode="${xe(n)}"/>`).join('')}</numFmts>` : ''}<fonts count="${fonts.length}">${fonts.join('')}</fonts><fills count="${fills.length}">${fills.join('')}</fills><borders count="${borders.length}">${borders.join('')}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    const nm = xe((o.name || 'Аркуш').replace(/[\\\/\?\*\[\]:]/g, ' ').slice(0, 31));
    return zip([
      { name: '[Content_Types].xml', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>' },
      { name: '_rels/.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
      { name: 'xl/workbook.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${nm}" sheetId="1" r:id="rId1"/></sheets></workbook>` },
      { name: 'xl/_rels/workbook.xml.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
      { name: 'xl/worksheets/sheet1.xml', data: sheet },
      { name: 'xl/styles.xml', data: styles }
    ]);
  }

  function save(fileName, o) {
    const blob = build(o), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = fileName; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  window.ZAXlsx = { build, save, colName };
})();
