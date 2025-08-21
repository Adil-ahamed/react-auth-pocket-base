import React from "react";
import { Box, Typography, Button } from "@mui/material";

function TermsAndConditions({ onClose }) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom mb={3}>
        Terms <span style={{color:'#5a5a5aff'}}>& Conditions</span> 
      </Typography>

      <Typography variant="body2" paragraph>
        These are the Terms and Conditions governing the use of this Service and
        the agreement that operates between You and the Company. These Terms
        and Conditions set out the rights and obligations of all users regarding
        the use of the Service.
      </Typography>

      <Typography variant="body2" paragraph>
        Your access to and use of the Service is conditioned on Your acceptance
        of and compliance with these Terms and Conditions. These Terms and
        Conditions apply to all visitors, users and others who access or use the
        Service.
      </Typography>

      <Typography variant="body2" paragraph>
        By accessing or using the Service You agree to be bound by these Terms
        and Conditions. If You disagree with any part of these Terms and
        Conditions then You may not access the Service.
      </Typography>

      <Typography variant="body2" paragraph>
        You represent that you are over the age of 18. The Company does not
        permit those under 18 to use the Service.
      </Typography>

      <Typography variant="body2" paragraph>
        Your access to and use of the Service is also conditioned on Your
        acceptance of and compliance with the Privacy Policy of the Company. Our
        Privacy Policy describes Our policies and procedures on the collection,
        use and disclosure of Your personal information when You use the
        Application or the Website and tells You about Your privacy rights and
        how the law protects You. Please read Our Privacy Policy carefully before
        using Our Service.
      </Typography>

      <Button
      sx={{mt:2}}
      size="large"
        variant="contained"
        onClick={onClose}
      color="secondary"
      >
        Close
      </Button>
    </Box>
  );
}

export default TermsAndConditions;
