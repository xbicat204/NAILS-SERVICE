import React, { useEffect, useState } from 'react';
import { Alert, Box, Button, Chip, Grid, Paper, Stack, TextField, Typography } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { actionButtonSx, formCardSx, formPageSx, heroCardSx } from '../styles/formStyles';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAdmin, isAuthenticated, isLoading, login, error } = useAuth();
  const [credentials, setCredentials] = useState({
    email: 'user@example.com',
    password: '123456'
  });
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      const nextPath = location.state?.from?.pathname || (isAdmin ? '/admin' : '/activities');
      navigate(nextPath, { replace: true });
    }
  }, [isAdmin, isAuthenticated, isLoading, location.state, navigate]);

  const handleChange = (field) => (event) => {
    setCredentials((prev) => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    try {
      await login(credentials.email.trim(), credentials.password.trim());
    } catch (loginError) {
      setSubmitError(loginError.message || 'Dang nhap that bai.');
    }
  };

  return (
    <Box sx={{ ...formPageSx, minHeight: '70vh' }}>
      <Grid container spacing={3} alignItems="stretch" justifyContent="center">
        <Grid item xs={12} lg={5}>
          <Paper sx={heroCardSx}>
            <Stack spacing={1.5}>
              <Chip label="Welcome Back" color="secondary" sx={{ width: 'fit-content', fontWeight: 800 }} />
              <Typography variant="h3" sx={{ color: '#e91e63', lineHeight: 1.05 }}>
                Dang nhap
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                Truy cap tai khoan de dat lich, theo doi lich hen va quan ly he thong neu ban la admin.
              </Typography>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={10} md={8} lg={5}>
          <Paper sx={formCardSx}>
            <Stack spacing={2} component="form" onSubmit={handleSubmit}>
              {(submitError || error) && <Alert severity="error">{submitError || error}</Alert>}

              <TextField label="Email" type="email" value={credentials.email} onChange={handleChange('email')} required fullWidth />
              <TextField
                label="Mat khau"
                type="password"
                value={credentials.password}
                onChange={handleChange('password')}
                required
                fullWidth
              />

              <Button type="submit" variant="contained" color="secondary" disabled={isLoading} size="large" sx={actionButtonSx}>
                {isLoading ? 'Dang xu ly...' : 'Dang nhap'}
              </Button>
            </Stack>

            <Stack spacing={1.5} sx={{ mt: 3 }}>
              <Alert severity="info">Admin: admin@example.com / 123456</Alert>
              <Alert severity="success">User: user@example.com / 123456</Alert>
              <Alert severity="warning">Tai khoan mai@example.com dang o trang thai inactive va khong the dang nhap.</Alert>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default LoginPage;
