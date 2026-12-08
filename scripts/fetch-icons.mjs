/**
 * Скачивает иконки (Lucide + Simple Icons) и собирает src/icons.ts.
 * Запускать только при необходимости добавить/обновить иконки:
 *   node scripts/fetch-icons.mjs
 */
import { writeFile } from 'node:fs/promises';

const lucide = [
  'zap', 'users', 'trophy', 'server', 'gamepad-2', 'sparkles', 'shield-check',
  'arrow-right', 'arrow-up-right', 'menu', 'x', 'external-link', 'clock',
  'chevron-down', 'globe', 'link-2', 'message-circle', 'heart', 'calendar',
  'map-pin', 'check', 'plus', 'star', 'crown', 'life-buoy', 'radio',
];
const brands = ['discord', 'telegram', 'youtube', 'github'];

const extract = (raw) => {
  const viewBox = raw.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 24 24';
  const body = raw
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>[\s\S]*$/, '')
    .replace(/\s+/g, ' ')
    .trim();
  return { viewBox, body };
};

const icons = {};

for (const name of lucide) {
  const res = await fetch(`https://unpkg.com/lucide-static@latest/icons/${name}.svg`);
  if (!res.ok) throw new Error(`lucide ${name}: ${res.status}`);
  icons[name] = { ...extract(await res.text()), filled: false };
}

for (const name of brands) {
  const res = await fetch(`https://cdn.simpleicons.org/${name}`);
  if (!res.ok) throw new Error(`simple-icons ${name}: ${res.status}`);
  icons[name] = { ...extract(await res.text()), filled: true };
}

const entries = Object.entries(icons)
  .map(([name, v]) => `  ${JSON.stringify(name)}: { viewBox: ${JSON.stringify(v.viewBox)}, filled: ${v.filled}, body: ${JSON.stringify(v.body)} },`)
  .join('\n');

const file = `// Сгенерировано scripts/fetch-icons.mjs — не редактировать вручную.
export type IconData = { viewBox: string; filled: boolean; body: string };

export const icons: Record<string, IconData> = {
${entries}
};
`;

await writeFile(new URL('../src/icons.ts', import.meta.url), file, 'utf8');
console.log(`icons.ts: ${Object.keys(icons).length} иконок`);
