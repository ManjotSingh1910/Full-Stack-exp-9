import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosConfig';
import Navbar from '../components/Navbar';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import Divider from '@mui/material/Divider';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import BadgeIcon from '@mui/icons-material/Badge';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import RefreshIcon from '@mui/icons-material/Refresh';
import LockIcon from '@mui/icons-material/Lock';

const pageStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
  pt: '80px',
};

const glassCard = {
  background: 'rgba(255,255,255,0.05)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 3,
  boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
  },
};

export default function UserDashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/api/user/profile');
      setProfile(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Failed to load profile data.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const profileFields = profile
    ? [
        { label: 'Username', value: profile.username || user?.username, icon: <PersonIcon /> },
        { label: 'Email', value: profile.email || `${user?.username}@rbac.local`, icon: <EmailIcon /> },
        { label: 'User ID', value: profile.id || profile.userId || '#USR-001', icon: <BadgeIcon /> },
        { label: 'Member Since', value: profile.createdAt || new Date().toLocaleDateString(), icon: <CalendarTodayIcon /> },
      ]
    : [];

  return (
    <Box sx={pageStyle}>
      <Navbar />
      <Box sx={{ maxWidth: 1100, mx: 'auto', px: 3, py: 4 }}>

        {/* Welcome Banner */}
        <Card sx={{ ...glassCard, mb: 4, background: 'linear-gradient(135deg, rgba(96,165,250,0.15) 0%, rgba(167,139,250,0.15) 100%)' }}>
          <CardContent sx={{ py: 3, display: 'flex', alignItems: 'center', gap: 3 }}>
            <Avatar
              sx={{
                width: 72, height: 72,
                background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                fontSize: 28, fontWeight: 700,
                boxShadow: '0 8px 24px rgba(96,165,250,0.4)',
              }}
            >
              {user?.username?.[0]?.toUpperCase() || 'U'}
            </Avatar>
            <Box>
              <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                Welcome back, {user?.username}! 👋
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.6)', mt: 0.5 }}>
                You are logged in as a standard user.
              </Typography>
              <Chip
                label="ROLE_USER"
                size="small"
                sx={{
                  mt: 1,
                  backgroundColor: 'rgba(96,165,250,0.2)',
                  color: '#60a5fa',
                  border: '1px solid #60a5fa',
                  fontWeight: 700,
                }}
              />
            </Box>
            <Button
              id="user-refresh-profile-btn"
              variant="outlined"
              size="small"
              startIcon={<RefreshIcon />}
              onClick={fetchProfile}
              sx={{
                ml: 'auto',
                borderColor: 'rgba(96,165,250,0.5)',
                color: '#60a5fa',
                '&:hover': { borderColor: '#60a5fa', backgroundColor: 'rgba(96,165,250,0.1)' },
              }}
            >
              Refresh
            </Button>
          </CardContent>
        </Card>

        {/* Access Restrictions Notice */}
        <Alert
          icon={<LockIcon />}
          severity="info"
          sx={{
            mb: 4,
            backgroundColor: 'rgba(96,165,250,0.1)',
            color: '#bfdbfe',
            border: '1px solid rgba(96,165,250,0.3)',
            '& .MuiAlert-icon': { color: '#60a5fa' },
          }}
        >
          As a <strong>USER</strong>, you can only access <strong>/api/user/profile</strong>. Admin endpoints are restricted.
        </Alert>

        {loading ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <CircularProgress sx={{ color: '#a78bfa' }} size={48} />
            <Typography sx={{ mt: 2, color: 'rgba(255,255,255,0.6)' }}>Loading profile...</Typography>
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ backgroundColor: 'rgba(239,68,68,0.15)', color: '#fca5a5', border: '1px solid rgba(239,68,68,0.3)' }}>
            {error}
          </Alert>
        ) : (
          <Grid container spacing={3}>
            {/* Profile Info */}
            <Grid item xs={12} md={6}>
              <Card sx={glassCard}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: '#a78bfa', fontWeight: 700, mb: 2 }}>
                    👤 My Profile  <Typography component="span" variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', ml: 1 }}>/api/user/profile</Typography>
                  </Typography>
                  <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 2 }} />
                  {profileFields.map(({ label, value, icon }) => (
                    <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Box sx={{ color: '#60a5fa' }}>{icon}</Box>
                      <Box>
                        <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>
                          {label}
                        </Typography>
                        <Typography sx={{ color: 'white', fontWeight: 500 }}>{value}</Typography>
                      </Box>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>

            {/* Permissions Card */}
            <Grid item xs={12} md={6}>
              <Card sx={glassCard}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: '#a78bfa', fontWeight: 700, mb: 2 }}>
                    🔐 My Permissions
                  </Typography>
                  <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 2 }} />
                  {[
                    { label: 'View Profile', allowed: true },
                    { label: 'Update Profile', allowed: true },
                    { label: 'Access Admin Panel', allowed: false },
                    { label: 'Manage Users', allowed: false },
                    { label: 'View System Logs', allowed: false },
                    { label: 'Delete Accounts', allowed: false },
                  ].map(({ label, allowed }) => (
                    <Box key={label} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                      <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>{label}</Typography>
                      <Chip
                        label={allowed ? '✓ Allowed' : '✗ Denied'}
                        size="small"
                        sx={{
                          backgroundColor: allowed ? 'rgba(52,211,153,0.2)' : 'rgba(239,68,68,0.2)',
                          color: allowed ? '#34d399' : '#f87171',
                          border: `1px solid ${allowed ? '#34d399' : '#f87171'}`,
                          fontWeight: 600, fontSize: 11,
                        }}
                      />
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>

            {/* Admin Button - Hidden for USER */}
            <Grid item xs={12}>
              <Card sx={{ ...glassCard, background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.2)' }}>
                <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <LockIcon sx={{ color: '#f87171', fontSize: 28 }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ color: '#f87171', fontWeight: 700 }}>Admin Controls</Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
                      Admin panel is not accessible to USER role. This demonstrates RBAC UI control.
                    </Typography>
                  </Box>
                  <Button
                    id="user-admin-btn-disabled"
                    variant="contained"
                    disabled
                    sx={{
                      backgroundColor: 'rgba(239,68,68,0.3)',
                      color: 'rgba(255,255,255,0.3)',
                    }}
                  >
                    Admin Panel
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            {/* API Response Preview */}
            {profile && (
              <Grid item xs={12}>
                <Card sx={glassCard}>
                  <CardContent>
                    <Typography variant="h6" sx={{ color: '#a78bfa', fontWeight: 700, mb: 2 }}>
                      📄 API Response  <Typography component="span" variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', ml: 1 }}>GET /api/user/profile</Typography>
                    </Typography>
                    <Box
                      sx={{
                        background: 'rgba(0,0,0,0.4)',
                        borderRadius: 2,
                        p: 2,
                        fontFamily: 'monospace',
                        fontSize: 13,
                        color: '#34d399',
                        overflowX: 'auto',
                        border: '1px solid rgba(52,211,153,0.2)',
                      }}
                    >
                      <pre style={{ margin: 0 }}>{JSON.stringify(profile, null, 2)}</pre>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            )}
          </Grid>
        )}
      </Box>
    </Box>
  );
}
