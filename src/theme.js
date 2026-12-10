import { createTheme } from '@mui/material/styles';

// Design tokens: Figma variable collection "Gullak / color"
export const t = {
  cream: '#FFFCF2', paper: '#FFFFFF', ink: '#2A1A12', inkSoft: '#6B5446', orange: '#FF7A2F', orangeDeep: '#E0561B',
  rust: '#BC4B24', peach: '#FFD9B8', violet: '#7B5CFF', violetSoft: '#E9E3FF', yellow: '#FFC93C',
  sky: '#3FA9FF', skySoft: '#DDF0FF', mint: '#4CC38A', pink: '#FF8FB1', error: '#D1333D',
};
const chunky = (c = t.ink, y = 5) => `0 ${y}px 0 ${c}`;
const display = '"Fredoka", "Poppins", system-ui, sans-serif';
const body = '"Nunito", "Poppins", system-ui, sans-serif';

const theme = createTheme({
  palette: {
    primary: { main: t.orangeDeep, contrastText: '#fff' },
    secondary: { main: t.violet },
    error: { main: t.error },
    success: { main: t.mint },
    background: { default: t.cream, paper: t.paper },
    text: { primary: t.ink, secondary: t.inkSoft },
  },
  shape: { borderRadius: 18 },
  typography: {
    fontFamily: body,
    h1: { fontFamily: display, fontWeight: 700, fontSize: 'clamp(48px, 6.7vw, 96px)', lineHeight: 0.94 },
    h2: { fontFamily: display, fontWeight: 700, fontSize: 'clamp(34px, 4.2vw, 60px)', lineHeight: 1.05 },
    h3: { fontFamily: display, fontWeight: 600, fontSize: 'clamp(24px, 2.4vw, 32px)', lineHeight: 1.15 },
    button: { fontFamily: display, fontWeight: 600, fontSize: 20, textTransform: 'none', lineHeight: 1.2 },
    body1: { fontSize: 18, lineHeight: 1.5 },
    body2: { fontSize: 16 },
  },
  transitions: { duration: { shortest: 150, standard: 250, complex: 400 } },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: true },
      variants: [
        { props: { variant: 'soft' }, style: { background: t.violetSoft, color: t.violet, '&:hover': { background: '#DCD3FF' } } },
      ],
      styleOverrides: {
        root: {
          borderRadius: 999, padding: '16px 30px', minHeight: 48,
          transition: 'transform .15s cubic-bezier(.22,1,.36,1), box-shadow .15s, background-color .15s',
          '&:active': { transform: 'translateY(4px)', boxShadow: chunky(t.ink, 1) },
          '&:focus-visible': { outline: `3px solid ${t.violet}`, outlineOffset: 3 },
          '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover, &:active': { transform: 'none' } },
        },
        contained: {
          boxShadow: chunky(t.rust),
          '&:hover': { boxShadow: chunky(t.rust, 7), transform: 'translateY(-2px)', background: t.orangeDeep },
          '&:active': { boxShadow: chunky(t.rust, 1) },
        },
        outlined: {
          background: t.paper, color: t.ink, border: `2.5px solid ${t.ink}`, boxShadow: chunky(t.ink, 4), padding: '13.5px 27.5px',
          '&:hover': { border: `2.5px solid ${t.ink}`, background: t.paper, transform: 'translateY(-2px)', boxShadow: chunky(t.ink, 6) },
        },
      },
    },
    MuiTextField: { defaultProps: { fullWidth: true, variant: 'outlined' } },
    MuiFormControl: { styleOverrides: { root: { '& > .MuiInputLabel-root': { position: 'static', transform: 'none' } } } },
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: {
          position: 'static', transform: 'none', fontWeight: 700, fontSize: 15, color: t.ink, marginBottom: 8,
          whiteSpace: 'normal', overflow: 'visible',
          '&.Mui-focused': { color: t.ink }, '&.Mui-error': { color: t.ink },
          '& .MuiFormLabel-asterisk': { color: t.ink },
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: { root: { fontWeight: 700, fontSize: 15, color: t.ink, '&.Mui-focused': { color: t.ink } } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 18, background: t.paper,
          '& .MuiOutlinedInput-notchedOutline': { border: '2px solid rgba(42,26,18,.25)', top: 0, transition: 'border-color .15s' },
          '& legend': { display: 'none' },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: t.ink },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderWidth: 3, borderColor: t.violet },
          '&.Mui-error .MuiOutlinedInput-notchedOutline, &.Mui-error:hover .MuiOutlinedInput-notchedOutline': { borderWidth: 2, borderColor: t.error },
          '&.Mui-error.Mui-focused .MuiOutlinedInput-notchedOutline': { borderWidth: 3 },
        },
        input: { padding: '15px 18px', fontSize: 17 },
        multiline: { padding: 0 },
      },
    },
    MuiFormHelperText: { styleOverrides: { root: { marginLeft: 0, marginRight: 0, fontWeight: 600, fontSize: 14 } } },
    MuiMenu: {
      styleOverrides: { paper: { borderRadius: 20, border: `2px solid ${t.ink}`, boxShadow: chunky(t.ink, 4), marginTop: 6 } },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: { borderRadius: 14, margin: '2px 8px', fontWeight: 600, '&.Mui-selected': { background: t.violetSoft, fontWeight: 800 } },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 44, border: `2.5px solid ${t.ink}`, boxShadow: chunky(t.ink, 10), background: t.paper },
        paperFullScreen: { borderRadius: 0, border: 0, boxShadow: 'none' },
      },
    },
    MuiBackdrop: { styleOverrides: { root: { background: 'rgba(42,26,18,.55)', '&.MuiBackdrop-invisible': { background: 'transparent' } } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 999, fontWeight: 700, fontSize: 14 } } },
    MuiCheckbox: { styleOverrides: { root: { color: t.ink, '&.Mui-checked': { color: t.orangeDeep } } } },
    MuiSlider: {
      styleOverrides: {
        root: { height: 12, padding: '14px 0' },
        rail: { height: 12, opacity: 1 },
        track: { height: 12, border: 0 },
        thumb: {
          width: 30, height: 30, background: t.paper, border: `3px solid ${t.ink}`, boxShadow: chunky(t.ink, 3),
          '&:hover, &.Mui-focusVisible': { boxShadow: `${chunky(t.ink, 3)}, 0 0 0 8px rgba(123,92,255,.2)` },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: { background: t.paper, border: `2px solid ${t.ink}`, borderRadius: 999, padding: 6, minHeight: 0 },
        indicator: { height: '100%', borderRadius: 999, background: t.ink, zIndex: 0 },
        flexContainer: { gap: 6 },
      },
    },
    MuiTab: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          zIndex: 1, minHeight: 0, minWidth: 0, padding: '11px 20px', borderRadius: 999, textTransform: 'none',
          fontWeight: 800, fontSize: 16, color: t.ink, opacity: 1, transition: 'color .25s',
          '&.Mui-selected': { color: '#fff' },
          '&.Mui-focusVisible': { outline: `3px solid ${t.violet}`, outlineOffset: 2 },
        },
      },
    },
    MuiToggleButtonGroup: { styleOverrides: { root: { gap: 8, flexWrap: 'wrap' }, grouped: { borderRadius: '999px !important', border: '0 !important', margin: '0 !important' } } },
    MuiToggleButton: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          borderRadius: 999, border: 0, padding: '8px 16px', textTransform: 'none', fontWeight: 700, fontSize: 14,
          color: t.ink, background: t.cream, lineHeight: 1.3,
          '&:hover': { background: '#F6EFD9' },
          '&.Mui-selected, &.Mui-selected:hover': { background: t.yellow, color: t.ink },
          '&.Mui-focusVisible': { outline: `3px solid ${t.violet}`, outlineOffset: 2 },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 999, border: `2px solid ${t.ink}`, fontWeight: 800, boxShadow: chunky(t.ink, 3), alignItems: 'center', color: t.ink },
        standardError: { background: '#FFE3E3' },
        standardInfo: { background: t.skySoft },
        filledSuccess: { background: t.mint, color: t.ink },
      },
    },
    MuiIconButton: {
      styleOverrides: { root: { '&:focus-visible': { outline: `3px solid ${t.violet}`, outlineOffset: 2 } } },
    },
  },
});

export default theme;
