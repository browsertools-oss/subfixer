import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { visitLines, topList } from '../scripts/visits-lines.mjs';

// Each component's <script> body is type-checked as its own file. A name the script
// uses but never declares (qa 36: LANGS in MkvToMp4.astro) fails here, instead of when
// a visitor picks a file and the page throws a ReferenceError.

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const COMPONENTS = ['MkvEdit', 'MkvExtract', 'MkvToMp4', 'Tool'];

function virtualName(component: string): string {
  return join(ROOT, 'src/components', component + '.script.ts');
}

// The body of the first <script> block, and the line in the .astro file where the body starts.
function scriptBody(component: string): { text: string; startLine: number } {
  const src = readFileSync(join(ROOT, 'src/components', component + '.astro'), 'utf8');
  const m = src.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(m, `${component}.astro has no <script> block`);
  const startLine = src.slice(0, m.index).split('\n').length;
  return { text: m[1], startLine };
}

const OPTIONS: ts.CompilerOptions = {
  noEmit: true,
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  allowImportingTsExtensions: true,
  skipLibCheck: true,
  lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'],
};

// Lists, per component, the "Cannot find name" errors (codes 2304 and 2552).
function unresolvedNames(): Map<string, string[]> {
  const bodies = new Map(COMPONENTS.map(c => [c, scriptBody(c)]));
  // `export {}` makes each script a module, so `let $` in one component does not
  // collide with the same name in another, and a name declared in one file cannot
  // hide an undeclared name in another.
  const virtual = new Map(COMPONENTS.map(c => [virtualName(c), bodies.get(c)!.text + '\nexport {};\n']));
  const host = ts.createCompilerHost(OPTIONS);
  const defaultGetSourceFile = host.getSourceFile;
  host.getSourceFile = (fileName, languageVersion, ...rest) => {
    const text = virtual.get(fileName);
    if (text !== undefined) return ts.createSourceFile(fileName, text, languageVersion, true);
    return defaultGetSourceFile(fileName, languageVersion, ...rest);
  };
  const defaultFileExists = host.fileExists;
  host.fileExists = fileName => virtual.has(fileName) || defaultFileExists(fileName);
  const program = ts.createProgram([...virtual.keys()], OPTIONS, host);

  const out = new Map<string, string[]>();
  for (const c of COMPONENTS) {
    const sf = program.getSourceFile(virtualName(c));
    assert.ok(sf, `${c} script was not loaded`);
    const problems = program.getSemanticDiagnostics(sf)
      .filter(d => d.code === 2304 || d.code === 2552)
      .map(d => {
        const at = d.start !== undefined ? sf.getLineAndCharacterOfPosition(d.start) : null;
        const line = at ? at.line + bodies.get(c)!.startLine : '?';
        return `${c}.astro line ${line}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`;
      });
    out.set(c, problems);
  }
  return out;
}

let cache: Map<string, string[]> | undefined;
function found(): Map<string, string[]> {
  return (cache ??= unresolvedNames());
}

for (const c of COMPONENTS) {
  test(`${c}.astro script declares every name it uses`, () => {
    assert.deepEqual(found().get(c), []);
  });
}

test('visitLines tells a missing Cloudflare row from a real 0', () => {
  const lines = visitLines({ '2026-12-09': 160, '2026-12-12': 0 }, '2026-12-13', 7);
  assert.equal(lines.length, 7);
  assert.equal(lines[0], '2026-12-06: no row');
  assert.equal(lines[3], '2026-12-09: 160');
  assert.equal(lines[4], '2026-12-10: no row');
  assert.equal(lines[6], '2026-12-12: 0');
  assert.deepEqual(visitLines(null, '2026-12-13', 7, 'token not set'), ['no answer (token not set)']);
});

test('topList sums visits per key and sorts them', () => {
  const g = [
    { sum: { visits: 2 }, dimensions: { requestPath: '/a/' } },
    { sum: { visits: 5 }, dimensions: { requestPath: '/b/' } },
    { sum: { visits: 1 }, dimensions: { requestPath: '/a/' } },
  ];
  assert.equal(topList(g, 'requestPath', 10), '/b/ 5, /a/ 3');
  assert.equal(topList([], 'requestPath'), 'none');
});
