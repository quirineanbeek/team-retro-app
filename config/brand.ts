// Albert Heijn Design System - Official Pantry Tokens
// Source: design-system-pantry-web (AH Light Theme)

export const AH_COLORS = {
  // Foreground colors - for text, icons, borders, neutral interactions
  foreground: {
    primary: '#26313a', // color-foreground-primary-default
    secondary: '#647887', // color-foreground-secondary-default
    tertiary: '#e6e9ed', // color-foreground-tertiary-default
    disabled: '#a7adb4', // color-foreground-primary-disabled
    inverse: '#ffffff', // color-foreground-inverted-default
  },

  // Background colors - for canvas, cards, inputs, neutral interactions
  background: {
    primary: '#ffffff', // color-background-primary-default
    secondary: '#f3f6f8', // color-background-secondary-default
    tertiary: '#e6e9ed', // color-background-tertiary-default
    inverse: '#26313a', // color-background-inverted-default
    overlay: 'rgba(38, 49, 58, 0.5)', // color-background-overlay
  },

  // Action colors - for CTAs, selections (interactive components only)
  action: {
    primary: '#00ade6', // color-action-primary-default - AH signature blue
    primaryHover: '#3cc0eb', // color-action-primary-hover
    primaryPressed: '#0894c4', // color-action-primary-pressed
    primaryDisabled: '#b2e6f7', // color-action-primary-disabled
    primarySubtle: '#f2fbfe', // color-action-primary-subtle-default
    destructive: '#ee0000', // color-action-destructive-default
    destructiveHover: '#fe1b1b', // color-action-destructive-hover
  },

  // Feedback colors - for toasts, tags, inline messaging, input feedback
  feedback: {
    info: {
      default: '#26313a', // color-feedback-information-default
      subtle: '#f3f6f8', // color-feedback-information-subtle
    },
    success: {
      default: '#14d055', // color-feedback-success-default
      strong: '#1e8542', // color-feedback-success-strong
      subtle: '#e3f9eb', // color-feedback-success-subtle
    },
    warning: {
      default: '#fec817', // color-feedback-warning-default
      strong: '#cb8322', // color-feedback-warning-strong
      subtle: '#fff3cc', // color-feedback-warning-subtle
    },
    error: {
      default: '#ee0000', // color-feedback-error-default
      strong: '#a40000', // color-feedback-error-strong
      subtle: '#feebeb', // color-feedback-error-subtle
    },
    attention: {
      default: '#ff7900', // color-feedback-attention-default
      strong: '#942d07', // color-feedback-attention-strong
      subtle: '#fff1e5', // color-feedback-attention-subtle
    },
  },

  // Accent colors - for brand feeling, icons, labels (decorative only)
  accent: {
    primary: '#00ade6', // color-accent-primary
    discount: '#ff7900', // color-accent-discount
    premium: '#d89e3c', // color-accent-premium
    new: '#f91077', // color-accent-new
    highlight: '#fec817', // color-accent-highlight
  },

  // Chart colors for data visualization
  chart: {
    blue: { bold: '#00ade6', subtle: '#b2e6f7' },
    green: { bold: '#16c052', subtle: '#e3f9eb' },
    orange: { bold: '#ff7900', subtle: '#ffc999' },
    red: { bold: '#ee0000', subtle: '#ffbcbc' },
    purple: { bold: '#864793', subtle: '#d0bbde' },
    indigo: { bold: '#3366ca', subtle: '#d4ecff' },
    mint: { bold: '#0daea7', subtle: '#dcf2ef' },
    pink: { bold: '#f91077', subtle: '#fecfe4' },
    yellow: { bold: '#fec817', subtle: '#fff3cc' },
    silver: { bold: '#404a52', subtle: '#a7adb4' },
  },

  // Static colors - maintain same value across themes
  static: {
    light: '#ffffff', // color-static-light
    dark: '#26313a', // color-static-dark
  },

  // Borders
  border: {
    default: '#e6e9ed',
    subtle: '#f3f6f8',
    strong: '#a7adb4',
  },
};

export const AH_TYPOGRAPHY = {
  fontFamily: {
    primary: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    heading: 'Inter, sans-serif',
  },
  fontSize: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

// Elevation (shadows) - from AH Pantry design system
export const AH_ELEVATION = {
  xs: '0px 1px 4px 0px rgba(38,49,58,0.16)', // elevation-bottom-xs
  s: '0px 4px 4px 0px rgba(38,49,58,0.04), 0px 8px 16px 0px rgba(38,49,58,0.08)', // elevation-bottom-s
  m: '0px 4px 4px 0px rgba(38,49,58,0.04), 0px 16px 32px 0px rgba(38,49,58,0.16)', // elevation-bottom-m
  l: '0px 6px 6px 0px rgba(38,49,58,0.06), 0px 24px 48px 0px rgba(38,49,58,0.24)', // elevation-bottom-l
  text: '0px 1px 4px 0px rgba(0,0,0,0.25)', // elevation-text-s
};

// Unified section theme - all sections use AH blue
export const SECTION_THEME = {
  gradient: 'linear-gradient(135deg, #00ade6 0%, #0894c4 100%)',
  accent: '#00ade6',
  light: '#f2fbfe'
};

// Glass-morphism styles
export const GLASS_STYLES = {
  card: {
    background: 'rgba(255, 255, 255, 0.85)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)'
  },
  cardDark: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.5)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.15)'
  },
  subtle: {
    background: 'rgba(255, 255, 255, 0.6)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)'
  }
};
