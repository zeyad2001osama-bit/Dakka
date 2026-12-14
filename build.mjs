import { build } from 'esbuild';
import { rm, mkdir } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist/assets', { recursive: true });

await build({
    entryPoints: { app: 'src/main.web.tsx' },
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['es2019'],
    outdir: 'dist/assets',
    entryNames: '[name]',
    assetNames: '[name]',
    loader: { '.woff2': 'file', '.ttf': 'file', '.svg': 'dataurl', '.png': 'dataurl' },
    define: { 'process.env.NODE_ENV': '"production"' },
    jsx: 'automatic',
    logLevel: 'info',
});
