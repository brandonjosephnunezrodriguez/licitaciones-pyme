import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export async function verificarCasos() {
  const root = fileURLToPath(new URL('../casos/', import.meta.url));
  const directories = (await readdir(root, { withFileTypes: true }))
    .filter(entry => entry.isDirectory());
  assert.ok(directories.length >= 3, 'Se requieren al menos tres expedientes');
  const codes = new Set();

  for (const directory of directories) {
    const folder = join(root, directory.name);
    const pauta = JSON.parse(await readFile(join(folder, 'pauta.json'), 'utf8'));
    assert.match(pauta.codigo, /^DEMO-\d{3}$/);
    assert.ok(!codes.has(pauta.codigo), `Código repetido en ${directory.name}`);
    codes.add(pauta.codigo);
    assert.ok(Array.isArray(pauta.hallazgos) && pauta.hallazgos.length > 0);
    assert.ok(pauta.hallazgos.some(item => item.critico === true));

    const pageCounts = new Map();
    for (const finding of pauta.hallazgos) {
      assert.ok(finding.tipo?.trim() && finding.respuesta?.trim());
      assert.equal(typeof finding.critico, 'boolean');
      assert.ok(Array.isArray(finding.referencias) && finding.referencias.length > 0);
      for (const { archivo, pagina } of finding.referencias) {
        assert.equal(archivo, basename(archivo));
        assert.match(archivo, /^[a-z0-9-]+\.pdf$/);
        if (!pageCounts.has(archivo)) {
          const pdf = await readFile(join(folder, archivo), 'latin1');
          assert.ok(pdf.startsWith('%PDF-'), `${archivo} debe ser un PDF`);
          const pages = pdf.match(/\/Type\s*\/Pages\b[^>]*\/Count\s+(\d+)/);
          assert.ok(pages, `No se pudo comprobar el número de páginas de ${archivo}`);
          pageCounts.set(archivo, Number(pages[1]));
        }
        assert.ok(Number.isInteger(pagina) && pagina >= 1 && pagina <= pageCounts.get(archivo),
          `Página inválida en ${directory.name}/${archivo}`);
      }
    }
    console.log(`${pauta.codigo}: ${pauta.hallazgos.length} hallazgos y ${pageCounts.size} PDF`);
  }
}

await verificarCasos();
