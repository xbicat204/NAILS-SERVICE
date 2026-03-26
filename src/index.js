import React from 'react';
import ReactDOM from 'react-dom/client'; 
import './index.css'; 
import App from './App';
import './App.css'; 

import { CssBaseline } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles'; 
import { AuthProvider } from './contexts/AuthContext';


const theme = createTheme({
  palette: {
    primary: {
      main: '#2f1c2f'
    },
    secondary: {
      main: '#e91e63'
    },
    background: {
      default: '#fff9fb',
      paper: '#ffffff'
    }
  },
  shape: {
    borderRadius: 2
  },
  typography: {
    fontFamily: '"Segoe UI Rounded", "Arial Rounded MT Bold", "Trebuchet MS", "Verdana", sans-serif',
    h3: {
      fontWeight: 900
    },
    h4: {
      fontWeight: 800
    },
    h5: {
      fontWeight: 800
    },
    button: {
      textTransform: 'none',
      fontWeight: 700
    }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          color: '#2f1c2f',
          background:
            'linear-gradient(180deg, #fff9fb 0%, #ffffff 35%, #fff8fb 100%)'
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 2
        }
      }
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true
      },
      styleOverrides: {
        root: {
          borderRadius: 2,
          paddingInline: 20
        },
        containedSecondary: {
          boxShadow: '0 16px 30px rgba(233, 30, 99, 0.2)'
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          backgroundColor: '#fff',
          transition: 'box-shadow 160ms ease, border-color 160ms ease',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(47, 28, 47, 0.12)'
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(233, 30, 99, 0.45)'
          },
          '&.Mui-focused': {
            boxShadow: '0 0 0 4px rgba(233, 30, 99, 0.1)'
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#e91e63',
            borderWidth: 1
          }
        },
        input: {
          paddingTop: 14,
          paddingBottom: 14
        }
      }
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: '#7c6176',
          fontWeight: 600
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 2,
          border: '1px solid rgba(233, 30, 99, 0.08)',
          boxShadow: '0 24px 60px rgba(47, 28, 47, 0.16)'
        }
      }
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 2
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          fontWeight: 700
        }
      }
    }
  }
});

const root = ReactDOM.createRoot(document.getElementById('root')); 
root.render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <AuthProvider>
      <App />
    </AuthProvider>
  </ThemeProvider>
);
