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
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PeopleIcon from '@mui/icons-material/People';
import SecurityIcon from '@mui/icons-material/Security';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import RefreshIcon from '@mui/icons-material/Refresh';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const pageStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #1a0533 0%, #2d1b69 50%, #1e1040 100%)',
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

const statColors = [
  { bg: 'rgba(248,113,113,0.15)', border: '#f87171', text: '#f87171', icon: '#f87171' },
  { bg: 'rgba(167,139,250,0.15)', border: '#a78bfa', text: '#a78bfa', icon: '#a78bfa' },
  { bg: 'rgba(52,211,153,0.15)', border: '#34d399', text: '#34d399', icon: '#34d399' },
  { bg: 'rgba(251,191,36,0.15)', border: '#fbbf24', text: '#fbbf24', icon: '#fbbf24' },
];

// Mock user list for the admin user management table
const mockUsers = [
  { id: 1, username: 'john_doe', email: 'john@rbac.local', role: 'ROLE_USER', status: 'Active' },
  { id: 2, username: 'jane_smith', email: 'jane@rbac.local', role: 'ROLE_ADMIN', status: 'Active' },
  { id: 3, username: 'bob_builder', email: 'bob@rbac.local', role: 'ROLE_USER', status: 'Inactive' },
  { id: 4, username: 'alice_wonder', email: 'alice@rbac.local', role: 'ROLE_USER', status: 'Active' },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const [dashData, setDashData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/api/admin/dashboard');
      setDashData(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Failed to load admin dashboard.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const stats = dashData
    ? [
        { label: 'Total Users', value: dashData.totalUsers ?? 24, icon: <PeopleIcon /> },
        { label: 'Active Sessions', value: dashData.activeSessions ?? 8, icon: <SecurityIcon /> },
        { label: 'API Calls Today', value: dashData.apiCallsToday ?? 342, icon: <BarChartIcon /> },
        { label: 'System Health', value: dashData.systemHealth ?? '100%', icon: <CheckCircleIcon /> },
      ]
    : [
        { label: 'Total Users', value: '—', icon: <PeopleIcon /> },
        { label: 'Active Sessions', value: '—', icon: <SecurityIcon /> },
        { label: 'API Calls Today', value: '—', icon: <BarChartIcon /> },
        { label: 'System Health', value: '—', icon: <CheckCircleIcon /> },
      ];

  return (
    <Box sx={pageStyle}>
      <Navbar />
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 3, py: 4 }}>

        {/* Welcome Banner */}
        <Card
          sx={{
            ...glassCard,
            mb: 4,
            background: 'linear-gradient(135deg, rgba(248,113,113,0.15) 0%, rgba(167,139,250,0.15) 100%)',
            border: '1px solid rgba(248,113,113,0.3)',
          }}
        >
          <CardContent sx={{ py: 3, display: 'flex', alignItems: 'center', gap: 3 }}>
            <Avatar
              sx={{
                width: 72, height: 72,
                background: 'linear-gradient(135deg, #f87171, #a78bfa)',
                fontSize: 28, fontWeight: 700,
                boxShadow: '0 8px 24px rgba(248,113,113,0.4)',
              }}
            >
              {user?.username?.[0]?.toUpperCase() || 'A'}
            </Avatar>
            <Box>
              <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                Admin Control Center 🛡️
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.6)', mt: 0.5 }}>
                Welcome, <strong style={{ color: '#f87171' }}>{user?.username}</strong> — you have full system access.
              </Typography>
              <Chip
                label="ROLE_ADMIN"
                size="small"
                sx={{
                  mt: 1,
                  backgroundColor: 'rgba(248,113,113,0.2)',
                  color: '#f87171',
                  border: '1px solid #f87171',
                  fontWeight: 700,
                }}
              />
            </Box>
            <Button
              id="admin-refresh-dashboard-btn"
              variant="outlined"
              size="small"
              startIcon={<RefreshIcon />}
              onClick={fetchDashboard}
              sx={{
                ml: 'auto',
                borderColor: 'rgba(248,113,113,0.5)',
                color: '#f87171',
                '&:hover': { borderColor: '#f87171', backgroundColor: 'rgba(248,113,113,0.1)' },
              }}
            >
              Refresh
            </Button>
          </CardContent>
        </Card>

        {/* Full Access Alert */}
        <Alert
          icon={<VerifiedUserIcon />}
          severity="success"
          sx={{
            mb: 4,
            backgroundColor: 'rgba(52,211,153,0.1)',
            color: '#a7f3d0',
            border: '1px solid rgba(52,211,153,0.3)',
            '& .MuiAlert-icon': { color: '#34d399' },
          }}
        >
          ADMIN role detected — you have access to <strong>/api/admin/dashboard</strong> and all protected endpoints.
        </Alert>

        {loading ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <CircularProgress sx={{ color: '#f87171' }} size={48} />
            <Typography sx={{ mt: 2, color: 'rgba(255,255,255,0.6)' }}>Loading admin dashboard...</Typography>
          </Box>
        ) : (
          <>
            {error && (
              <Alert severity="warning" sx={{ mb: 3, backgroundColor: 'rgba(251,191,36,0.1)', color: '#fde68a', border: '1px solid rgba(251,191,36,0.3)' }}>
                {error} — Showing mock data for demonstration.
              </Alert>
            )}

            {/* Stats Grid */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {stats.map((stat, i) => (
                <Grid item xs={6} md={3} key={stat.label}>
                  <Card sx={{ ...glassCard, background: statColors[i].bg, border: `1px solid ${statColors[i].border}33` }}>
                    <CardContent sx={{ textAlign: 'center', py: 3 }}>
                      <Box sx={{ color: statColors[i].icon, mb: 1 }}>{stat.icon}</Box>
                      <Typography variant="h4" sx={{ color: statColors[i].text, fontWeight: 800 }}>
                        {stat.value}
                      </Typography>
                      <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, mt: 0.5 }}>
                        {stat.label}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Admin Controls + Permissions */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {/* Admin Actions */}
              <Grid item xs={12} md={5}>
                <Card sx={glassCard}>
                  <CardContent>
                    <Typography variant="h6" sx={{ color: '#f87171', fontWeight: 700, mb: 2 }}>
                      🎛️ Admin Controls
                    </Typography>
                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 2 }} />
                    {[
                      { label: 'User Management', id: 'admin-btn-user-mgmt', icon: <PeopleIcon />, color: '#a78bfa' },
                      { label: 'System Settings', id: 'admin-btn-settings', icon: <SettingsIcon />, color: '#60a5fa' },
                      { label: 'Security Logs', id: 'admin-btn-security', icon: <SecurityIcon />, color: '#34d399' },
                      { label: 'Role Management', id: 'admin-btn-roles', icon: <AdminPanelSettingsIcon />, color: '#f87171' },
                    ].map((btn) => (
                      <Button
                        key={btn.label}
                        id={btn.id}
                        fullWidth
                        variant="outlined"
                        startIcon={btn.icon}
                        sx={{
                          mb: 1.5,
                          justifyContent: 'flex-start',
                          borderColor: `${btn.color}44`,
                          color: btn.color,
                          '&:hover': {
                            borderColor: btn.color,
                            backgroundColor: `${btn.color}15`,
                            transform: 'translateX(4px)',
                          },
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {btn.label}
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              </Grid>

              {/* Permissions */}
              <Grid item xs={12} md={7}>
                <Card sx={glassCard}>
                  <CardContent>
                    <Typography variant="h6" sx={{ color: '#f87171', fontWeight: 700, mb: 2 }}>
                      🔐 Full Permission Matrix
                    </Typography>
                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 2 }} />
                    {[
                      { label: 'View Profile', allowed: true },
                      { label: 'Update Profile', allowed: true },
                      { label: 'Access Admin Panel', allowed: true },
                      { label: 'Manage Users', allowed: true },
                      { label: 'View System Logs', allowed: true },
                      { label: 'Delete Accounts', allowed: true },
                    ].map(({ label, allowed }) => (
                      <Box key={label} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                        <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>{label}</Typography>
                        <Chip
                          label="✓ Allowed"
                          size="small"
                          sx={{
                            backgroundColor: 'rgba(52,211,153,0.2)',
                            color: '#34d399',
                            border: '1px solid #34d399',
                            fontWeight: 600, fontSize: 11,
                          }}
                        />
                      </Box>
                    ))}
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* User Management Table */}
            <Card sx={{ ...glassCard, mb: 4 }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: '#f87171', fontWeight: 700, mb: 2 }}>
                  👥 User Management  <Typography component="span" variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', ml: 1 }}>Admin Only</Typography>
                </Typography>
                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 2 }} />
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        {['ID', 'Username', 'Email', 'Role', 'Status', 'Actions'].map((h) => (
                          <TableCell key={h} sx={{ color: 'rgba(255,255,255,0.4)', borderColor: 'rgba(255,255,255,0.1)', fontWeight: 700, fontSize: 11, textTransform: 'uppercase' }}>
                            {h}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {mockUsers.map((u) => (
                        <TableRow key={u.id} sx={{ '&:hover': { backgroundColor: 'rgba(255,255,255,0.03)' } }}>
                          <TableCell sx={{ color: 'rgba(255,255,255,0.5)', borderColor: 'rgba(255,255,255,0.05)' }}>#{u.id}</TableCell>
                          <TableCell sx={{ color: 'white', fontWeight: 500, borderColor: 'rgba(255,255,255,0.05)' }}>{u.username}</TableCell>
                          <TableCell sx={{ color: 'rgba(255,255,255,0.6)', borderColor: 'rgba(255,255,255,0.05)' }}>{u.email}</TableCell>
                          <TableCell sx={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                            <Chip
                              label={u.role.replace('ROLE_', '')}
                              size="small"
                              sx={{
                                backgroundColor: u.role === 'ROLE_ADMIN' ? 'rgba(248,113,113,0.2)' : 'rgba(96,165,250,0.2)',
                                color: u.role === 'ROLE_ADMIN' ? '#f87171' : '#60a5fa',
                                border: `1px solid ${u.role === 'ROLE_ADMIN' ? '#f87171' : '#60a5fa'}`,
                                fontWeight: 700, fontSize: 10,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                            <Chip
                              label={u.status}
                              size="small"
                              sx={{
                                backgroundColor: u.status === 'Active' ? 'rgba(52,211,153,0.15)' : 'rgba(107,114,128,0.2)',
                                color: u.status === 'Active' ? '#34d399' : '#9ca3af',
                                fontSize: 10,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                            <Tooltip title="Edit">
                              <IconButton size="small" sx={{ color: '#a78bfa', '&:hover': { backgroundColor: 'rgba(167,139,250,0.1)' } }}>
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton size="small" sx={{ color: '#f87171', '&:hover': { backgroundColor: 'rgba(248,113,113,0.1)' } }}>
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>

            {/* API Response */}
            {dashData && (
              <Card sx={glassCard}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: '#f87171', fontWeight: 700, mb: 2 }}>
                    📄 API Response  <Typography component="span" variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', ml: 1 }}>GET /api/admin/dashboard</Typography>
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
                    <pre style={{ margin: 0 }}>{JSON.stringify(dashData, null, 2)}</pre>
                  </Box>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </Box>
    </Box>
  );
}
