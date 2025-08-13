import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const Contact = () => {
  return (
    <Box sx={{ py: 8, px: 2, backgroundColor: '#fff5e1' }}>
      <Typography variant="h4" sx={{ mb: 4, fontFamily: 'Bebas Neue', textAlign: 'center' }}>
        Contact Us
      </Typography>

      {/* Address */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>StitchMySalwar</Typography>
        <Typography> #1142, 23rd Main, 23rd Cross</Typography>
        <Typography> Sector-2, HSR Layout</Typography>
        <Typography> Bangalore - 560102</Typography>
        <Typography sx={{ mt: 2 }}>080 40919109</Typography>
        <Typography>733 80116920</Typography>
      </Box>

      {/* Map */}
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.23456789!2d77.641230!3d12.917640!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae138c3b123456%3A0x123456789abcdef!2sHSR%20Layout%2C%20Bangalore%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1691999999999!5m2!1sen!2sin"
          width="600"
          height="450"
          style={{ border: 0, maxWidth: '100%' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="StitchMySalwar Location"
        ></iframe>
      </Box>
    </Box>
  );
};

export default Contact;
