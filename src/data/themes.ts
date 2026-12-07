import { DesignSystemMeta } from '../types/site';

export const DESIGN_SYSTEMS: DesignSystemMeta[] = [
  {
    id: 'mongodb',
    name: 'MongoDB Cloud',
    inspiredBy: 'MongoDB Developer & Atlas Cloud',
    mode: 'dark',
    tagline: 'Deep slate-forest dark canvas paired with high-contrast leaf emerald actions.',
    fonts: {
      display: 'Plus Jakarta Sans',
      body: 'DM Sans',
      mono: 'JetBrains Mono',
    },
    swatches: {
      canvas: '#001E2B',
      surface: '#072634',
      accent: '#00ED64',
      ink: '#F2F7F4',
    },
    radiusLabel: '12px cards · 8px controls',
  },
  {
    id: 'claude',
    name: 'Claude Editorial',
    inspiredBy: 'Anthropic Claude',
    mode: 'light',
    tagline: 'Warm parchment canvas, bookish serif display headings, and calm sienna accents.',
    fonts: {
      display: 'Fraunces',
      body: 'DM Sans',
      mono: 'JetBrains Mono',
    },
    swatches: {
      canvas: '#F9F6F0',
      surface: '#FFFFFF',
      accent: '#B85334',
      ink: '#1C1917',
    },
    radiusLabel: '14px cards · 8px controls',
  },
  {
    id: 'airbnb',
    name: 'Airbnb Craft',
    inspiredBy: 'Airbnb Design Language System',
    mode: 'light',
    tagline: 'Airy pure-white framing, generous card radiuses, soft elevation, and rausch coral.',
    fonts: {
      display: 'Plus Jakarta Sans',
      body: 'Manrope',
      mono: 'JetBrains Mono',
    },
    swatches: {
      canvas: '#FFFFFF',
      surface: '#F7F7F7',
      accent: '#D90B38',
      ink: '#222222',
    },
    radiusLabel: '16px cards · 10px controls',
  },
  {
    id: 'airtable',
    name: 'Airtable Workspace',
    inspiredBy: 'Airtable Product System',
    mode: 'light',
    tagline: 'Structured cool-gray workspace grid, crisp modular borders, and cobalt actions.',
    fonts: {
      display: 'Outfit',
      body: 'Public Sans',
      mono: 'JetBrains Mono',
    },
    swatches: {
      canvas: '#F6F8FB',
      surface: '#FFFFFF',
      accent: '#166EE1',
      ink: '#111827',
    },
    radiusLabel: '10px cards · 6px controls',
  },
  {
    id: 'pinterest',
    name: 'Pinterest Showcase',
    inspiredBy: 'Pinterest Gestalt System',
    mode: 'light',
    tagline: 'Confident editorial gallery rhythm, expressive display type, and bold crimson.',
    fonts: {
      display: 'Bricolage Grotesque',
      body: 'DM Sans',
      mono: 'JetBrains Mono',
    },
    swatches: {
      canvas: '#FFFFFF',
      surface: '#F4F4F5',
      accent: '#CC001F',
      ink: '#111111',
    },
    radiusLabel: '20px cards · 12px controls',
  },
  {
    id: 'linear',
    name: 'Linear Terminal',
    inspiredBy: 'Linear Precision Engineering',
    mode: 'dark',
    tagline: 'Razor-sharp obsidian dark surfaces, ultra-clean borders, and focused indigo.',
    fonts: {
      display: 'Manrope',
      body: 'DM Sans',
      mono: 'JetBrains Mono',
    },
    swatches: {
      canvas: '#0B0C0E',
      surface: '#13151A',
      accent: '#6366F1',
      ink: '#F3F4F6',
    },
    radiusLabel: '8px cards · 6px controls',
  },
];

export function getDesignSystemMeta(id: string): DesignSystemMeta {
  return DESIGN_SYSTEMS.find((d) => d.id === id) ?? DESIGN_SYSTEMS[0];
}
