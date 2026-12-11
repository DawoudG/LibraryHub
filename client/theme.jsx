import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#17324D',
      dark: '#0F2235',
      light: '#345B7D',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#C99A3D',
      dark: '#9C7429',
      light: '#E3C47D',
      contrastText: '#12263A',
    },
    background: {
      default: '#F6F3ED',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#17212B',
      secondary: '#68737D',
    },
    success: {
      main: '#2E7D5B',
    },
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h2: {
      fontWeight: 800,
      letterSpacing: '-0.04em',
    },
    h4: {
      fontWeight: 750,
      letterSpacing: '-0.025em',
    },
    h5: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h6: {
      fontWeight: 700,
    },
    button: {
      textTransform: 'none',
      fontWeight: 700,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          minHeight: '100vh',
          background: 'linear-gradient(180deg, #F9F7F2 0%, #F3EFE7 100%)',
        },
        a: {
          color: 'inherit',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          paddingInline: 18,
          minHeight: 42,
          boxShadow: 'none',
        },
        contained: {
          boxShadow: '0 8px 20px rgba(23, 50, 77, 0.16)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(23, 50, 77, 0.08)',
          boxShadow: '0 18px 50px rgba(20, 35, 50, 0.08)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
    },
  },
})

export default theme
