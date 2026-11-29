import { readFileSync } from 'node:fs';
import ts from 'typescript';

const src = readFileSync('/home/runner/work/subfixer/subfixer/src/components/MkvToMp4.astro', 'utf8');
const m = src.match(/<script>([\s\S]*?)<\/script>/)!;
const name = '/home/runner/work/subfixer/subfixer/src/components/MkvToMp4.script.ts';
const options: ts.CompilerOptions = { noEmit: true, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, allowImportingTsExtensions: true, skipLibCheck: true, lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'] };
const host = ts.createCompilerHost(options);
const dg = host.getSourceFile;
host.getSourceFile = (f, lv, ...rest) => f === name ? ts.createSourceFile(f, m[1], lv, true) : dg(f, lv, ...rest);
const p = ts.createProgram([name], options, host);
const sf = p.getSourceFile(name)!;
console.log('isModule', ts.isExternalModuleNameRelatable ? '' : '', sf.statements.length, 'stmts');
const all = [...p.getSemanticDiagnostics(sf), ...p.getSyntacticDiagnostics(sf), ...p.getGlobalDiagnostics()];
console.log(all.length, all.slice(0, 10).map(d => `${d.code} ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`));
console.log(m[1].includes('LANGS = langs'));
