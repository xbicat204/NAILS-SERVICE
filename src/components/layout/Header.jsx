import React from 'react';
import { AppBar, Box, Button, Chip, Toolbar, Typography } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const linkStyle = {
  textDecoration: 'none'
};

const Header = () => {
  const location = useLocation();
  const { isAuthenticated, isAdmin, logout, user } = useAuth();

  const isActive = (path) => location.pathname === path;

  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#f8bbd0', color: '#2f1c2f', boxShadow: 1 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <img src={require('../../assets/img/logo.jpg')} alt="Pink" width="52" />
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#e91e63' }}>
            PINK BEAUTY HUB
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" style={linkStyle}>
            <Button color="inherit" variant={isActive('/') ? 'contained' : 'text'} sx={{ borderRadius: 2 }}>
              Trang chu
            </Button>
          </Link>
          <Link to="/about" style={linkStyle}>
            <Button color="inherit" variant={isActive('/about') ? 'contained' : 'text'} sx={{ borderRadius: 2 }}>
              Gioi thieu
            </Button>
          </Link>
          <Link to="/services" style={linkStyle}>
            <Button color="inherit" variant={isActive('/services') ? 'contained' : 'text'} sx={{ borderRadius: 2 }}>
              Dich vu
            </Button>
          </Link>
          <Link to="/products" style={linkStyle}>
            <Button color="inherit" variant={isActive('/products') ? 'contained' : 'text'} sx={{ borderRadius: 2 }}>
              San pham
            </Button>
          </Link>
          {isAuthenticated && (
            <Link to="/messages" style={linkStyle}>
              <Button color="inherit" variant={isActive('/messages') ? 'contained' : 'text'} sx={{ borderRadius: 2 }}>
                Tin nhan
              </Button>
            </Link>
          )}
          {isAuthenticated && !isAdmin && (
            <Link to="/activities" style={linkStyle}>
              <Button color="inherit" variant={isActive('/activities') ? 'contained' : 'text'} sx={{ borderRadius: 2 }}>
                Lich hen cua ban
              </Button>
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin" style={linkStyle}>
              <Button color="inherit" variant={isActive('/admin') ? 'contained' : 'text'} sx={{ borderRadius: 2 }}>
                Quan tri
              </Button>
            </Link>
          )}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {isAuthenticated ? (
            <>
              <Chip
                label={isAdmin ? 'Admin' : 'User'}
                color={isAdmin ? 'secondary' : 'default'}
                size="small"
                sx={{ fontWeight: 700 }}
              />
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                {user?.email}
              </Typography>
              <Button onClick={logout} variant="outlined" color="inherit">
                Dang xuat
              </Button>
            </>
          ) : (
            <Link to="/login" style={linkStyle}>
              <Button variant="contained" color="secondary">
                Dang nhap
              </Button>
            </Link>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
