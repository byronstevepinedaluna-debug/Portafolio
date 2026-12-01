import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const rootDir = path.resolve(import.meta.dirname, '../..');

describe('Phase 1a base setup', () => {
  it('removes external Google Fonts stylesheet links from index.html and keeps Spanish title', () => {
    const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
    expect(html).not.toMatch(/fonts\.googleapis\.com/i);
    expect(html).not.toMatch(/fonts\.gstatic\.com/i);
    expect(html).toContain('lang="es"');
  });

  it('ships local favicon.svg and self-hosted WOFF2 font-face declarations in index.css', () => {
    expect(fs.existsSync(path.join(rootDir, 'public/favicon.svg'))).toBe(true);

    const fontsDir = path.join(rootDir, 'public/fonts');
    expect(fs.existsSync(fontsDir)).toBe(true);
    const woff2Files = fs.readdirSync(fontsDir).filter((f) => f.endsWith('.woff2'));
    expect(woff2Files.length).toBeGreaterThanOrEqual(3);

    const css = fs.readFileSync(path.join(rootDir, 'src/index.css'), 'utf8');
    expect(css).toContain('@font-face');
    expect(css).toContain('--color-studio-bg');
    expect(css).toContain('--color-paper-bg');
    expect(css).toContain('.clip-portrait-diagonal');
  });
});
