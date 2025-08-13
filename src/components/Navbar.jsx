import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" sx={{ backgroundColor: '#800020' }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', padding: '10px' }}>
          
          {/* Logo */}
          <Box component={Link} to="/" sx={{ display: 'inline-flex', alignItems: 'center' }}>
            <img
              src="/logo.png"
              alt="Stitch My Salwar"
              style={{ height: 60, display: 'block' }}
            />
          </Box>

          {/* Nav */}
          <Box>
            <Button
              variant="outlined"
              component={Link}
              to="/"
              sx={{
                color: '#fff5e1',
                borderColor: '#fff5e1',
                '&:hover': { borderColor: '#fff5e1', backgroundColor: 'rgba(255,245,225,0.1)' },
                mr: 1,
              }}
            >
              Home
            </Button>
            <Button
              variant="outlined"
              component={Link}
              to="/about"
              sx={{
                color: '#fff5e1',
                borderColor: '#fff5e1',
                '&:hover': { borderColor: '#fff5e1', backgroundColor: 'rgba(255,245,225,0.1)' },
                mr: 1,
              }}
            >
              About
            </Button>
            <Button
              variant="outlined"
              component={Link}
              to="/contact"
              sx={{
                color: '#fff5e1',
                borderColor: '#fff5e1',
                '&:hover': { borderColor: '#fff5e1', backgroundColor: 'rgba(255,245,225,0.1)' },
              }}
            >
              Contact
            </Button>
          </Box>

        </Toolbar>
      </AppBar>

      <Box sx={{ height: 80 }} />
    </Box>
  );
};

export default Navbar;
