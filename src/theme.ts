export const COLORS = {
  cream: '#F7F1E3',
  creamLight: '#FFFBF2',
  navy: '#1D2A44',
  teal: '#2A9D8F',
  tealDark: '#1F7A6F',
  tealLight: '#DDF3EF',
  coral: '#FF7A59',
  coralDark: '#E05A3A',
  coralLight: '#FFE3D9',
  yellow: '#F6BD60',
  yellowDark: '#D99A2B',
  yellowLight: '#FFF0C9',
  lavender: '#A78BFA',
  lavenderDark: '#7C5CE0',
  lavenderLight: '#ECE6FF',
  white: '#FFFFFF',
  muted: '#6F7789',
  mutedLight: '#E9E3D6',
  skin: '#F6C29B',
  skinDark: '#E3A57C',
  wood: '#E9C99E',
  woodDark: '#D4AE7C',
  grey: '#9AA1B2',
} as const;

export const FONT = {
  display: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif",
  body: "'Plus Jakarta Sans', 'Bricolage Grotesque', sans-serif",
} as const;

export const LAYOUT = {
  W: 1080,
  H: 1920,
  CX: 500,
  LEFT: 80,
  WIDTH: 840,
  STAGE_TOP: 330,
  STAGE_BOTTOM: 1120,
  CAPTION_TOP: 1150,
  CAPTION_HEIGHT: 265,
  HEADER_TOP: 212,
  PROGRESS_Y: 1426,
} as const;

/**
 * Kolom desain berada di x 80–920 (pusat 500), sedangkan pusat kanvas 1080
 * adalah x 540. Semua konten (scene, caption, chrome) digeser +40 px agar
 * simetris kiri-kanan di layar HP.
 */
export const CONTENT_SHIFT_X = 40;

export const shadow = (color: string = COLORS.navy, x = 6, y = 8) =>
  `${x}px ${y}px 0 ${color}`;
