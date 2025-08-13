import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { FaUsers } from "react-icons/fa";

const About = () => {
  return (
    <Box sx={{ py: 8, px: 2, backgroundColor: '#fff5e1', textAlign: 'center',minHeight: '60vh',display:'flex',flexDirection:'column',justifyContent:"space-around"}}>
      {/* Heading */}
      <Typography variant="h4" sx={{ mb: 6, fontFamily: 'Bebas Neue'}}>
        About Us
      </Typography>

      {/* Happy Customers Section */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
        <FaUsers style={{ fontSize: '50px', color: '#800020' }} />
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          2356 Happy Customers
        </Typography>
      </Box>
    </Box>
  );
};

export default About;
