import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosConfig';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import ShieldIcon from '@mui/icons-material/Shield';
import LoginIcon from '@mui/icons-material/Login';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/api/auth/login', { username, password });
      const data = response.data;

      // Normalise: backend may send { token, role } or { jwt, roles: [...] }
      const token = data.token || data.jwt || data.accessToken;
      let role = data.role || data.roles;

      // Handle array of roles (Spring Security format)
      if (Array.isArray(role)) {
        role = role.includes('ROLE_ADMIN') ? 'ROLE_ADMIN' : 'ROLE_USER';
      }
      // Handle "ADMIN" without prefix
      if (role === 'ADMIN') role = 'ROLE_ADMIN';
      if (role === 'USER') role = 'ROLE_USER';

      login({ token, role, username });

      if (role === 'ROLE_ADMIN') {
        navigate('/admin');
      } else {
        navigate('/user');
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data ||
        'Invalid credentials. Please try again.';
      setError(typeof msg === 'string' ? msg : 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background orbs */}
      <Box sx={{
        position: 'absolute', top: '10%', left: '10%',
        width: 300, height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)',
        animation: 'pulse 4s ease-in-out infinite',
      }} />
      <Box sx={{
        position: 'absolute', bottom: '10%', right: '10%',
        width: 250, height: 250,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(96,165,250,0.15) 0%, transparent 70%)',
        animation: 'pulse 4s ease-in-out infinite 2s',
      }} />

      <Card
        sx={{
          maxWidth: 420,
          width: '100%',
          mx: 2,
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 4,
          boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
          animation: 'slideUp 0.6s ease-out',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                display: 'inline-flex',
                p: 2,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
                mb: 2,
                boxShadow: '0 8px 32px rgba(167,139,250,0.4)',
              }}
            >
              <ShieldIcon sx={{ fontSize: 36, color: 'white' }} />
            </Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                background: 'linear-gradient(90deg, #a78bfa, #60a5fa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 0.5,
              }}
            >
              RBAC Portal
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
              Role-Based Access Control System
            </Typography>
          </Box>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <TextField
              id="login-username"
              fullWidth
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon sx={{ color: '#a78bfa' }} />
                  </InputAdornment>
                ),
              }}
              sx={inputSx}
            />
            <TextField
              id="login-password"
              fullWidth
              type="password"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon sx={{ color: '#a78bfa' }} />
                  </InputAdornment>
                ),
              }}
              sx={inputSx}
            />

            {error && (
              <Alert
                severity="error"
                sx={{
                  mt: 2,
                  backgroundColor: 'rgba(239,68,68,0.15)',
                  color: '#fca5a5',
                  border: '1px solid rgba(239,68,68,0.3)',
                  '& .MuiAlert-icon': { color: '#f87171' },
                }}
              >
                {error}
              </Alert>
            )}

            <Button
              id="login-submit-btn"
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              endIcon={loading ? <CircularProgress size={18} color="inherit" /> : <LoginIcon />}
              sx={{
                mt: 3,
                py: 1.5,
                fontWeight: 700,
                fontSize: 16,
                letterSpacing: 1,
                background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
                borderRadius: 3,
                boxShadow: '0 8px 32px rgba(167,139,250,0.35)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #9061f9, #3b82f6)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 40px rgba(167,139,250,0.5)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </Button>
          </form>

          {/* Demo credentials hint */}
          <Box
            sx={{
              mt: 3,
              p: 2,
              borderRadius: 2,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, mb: 1, fontWeight: 600 }}>
              Demo Credentials
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Box>
                <Typography sx={{ color: '#60a5fa', fontSize: 12 }}>👤 USER</Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: 11 }}>user / user123</Typography>
              </Box>
              <Box>
                <Typography sx={{ color: '#f87171', fontSize: 12 }}>🛡️ ADMIN</Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: 11 }}>admin / admin123</Typography>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

const inputSx = {
  '& .MuiOutlinedInput-root': {
    color: 'white',
    '& fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
    '&:hover fieldset': { borderColor: 'rgba(167,139,250,0.5)' },
    '&.Mui-focused fieldset': { borderColor: '#a78bfa' },
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 2,
  },
  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.5)' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#a78bfa' },
};
