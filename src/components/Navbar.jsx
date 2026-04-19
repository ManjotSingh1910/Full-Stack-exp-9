import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import ShieldIcon from '@mui/icons-material/Shield';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import Box from '@mui/material/Box';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = user?.role === 'ROLE_ADMIN';

  return (
    <AppBar
      position="fixed"
      sx={{
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        boxShadow: '0 4px 20px rgba(83, 52, 255, 0.4)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* Brand */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ShieldIcon sx={{ color: '#a78bfa', fontSize: 32 }} />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(90deg, #a78bfa, #60a5fa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: 1,
            }}
          >
            RBAC System
          </Typography>
        </Box>

        {/* User info + logout */}
        {user && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {isAdmin ? (
                <AdminPanelSettingsIcon sx={{ color: '#f87171' }} />
              ) : (
                <PersonIcon sx={{ color: '#60a5fa' }} />
              )}
              <Typography sx={{ color: '#e2e8f0', fontWeight: 500 }}>
                {user.username}
              </Typography>
            </Box>
            <Chip
              label={isAdmin ? 'ADMIN' : 'USER'}
              size="small"
              sx={{
                fontWeight: 700,
                letterSpacing: 1,
                backgroundColor: isAdmin
                  ? 'rgba(248, 113, 113, 0.2)'
                  : 'rgba(96, 165, 250, 0.2)',
                color: isAdmin ? '#f87171' : '#60a5fa',
                border: `1px solid ${isAdmin ? '#f87171' : '#60a5fa'}`,
              }}
            />
            <Button
              variant="outlined"
              size="small"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              sx={{
                borderColor: 'rgba(167, 139, 250, 0.5)',
                color: '#a78bfa',
                '&:hover': {
                  borderColor: '#a78bfa',
                  backgroundColor: 'rgba(167, 139, 250, 0.1)',
                  transform: 'translateY(-1px)',
                },
                transition: 'all 0.2s',
              }}
            >
              Logout
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
