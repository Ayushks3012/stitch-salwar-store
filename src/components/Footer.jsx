import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#800020',
        color: '#fff5e1',
        py: 4,
        px: 2,
        mt: 5,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      {/* logo footer */}
      <Box sx={{ mb: 2 }}>
        <img src="/logo.png" alt="Logo" style={{ height: 80 }} />
      </Box>

      <Typography variant="body2" sx={{ color: '#fff5e1' }}>
        © {new Date().getFullYear()} Stitch My Salwar. All rights reserved. 🤍Ayush
      </Typography>
    </Box>
  );
};

export default Footer;
