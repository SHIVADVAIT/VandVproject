import { color, styled } from "@mui/system";
import { Container, Typography, Button, DialogTitle, Box, TextField } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Link } from "react-router-dom";

export const StyledTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#ccc", // Default border color
    },
    "&:hover fieldset": {
      borderColor:"#ccc", // No border on hover
    },
    "&.Mui-focused fieldset": {
        borderColor: "#ccc", // Custom color when focused
    },
  },
});

export const StyledContainer = styled(Container)({
  marginTop: "2rem",
   ' & .color':{
    color: "#ff4500",
   },
   ' & .underline':{
    textDecoration: "underline",
   },
   ' & .subtitle1':{
    marginBottom: "5px",
    fontSize: "1.04rem",   },
    ' & .section_title':{
        
    },

});

export const StyledLink = styled(Link)({
  textDecoration: "underline",
  color: "#ff4500",
  fontWeight: "bold",
});

export const SectionTitle = styled(Typography)({
  color: "#ff4500",
  marginBottom: "1.5rem", // Matches `mb={6}`
  textAlign: "center",
  
});

export const StyledButton = styled(Button)(({ disabled }) => ({
  backgroundColor: disabled ? "#aba1a1" : "#ff4500",
  color: "#fff",
}));

export const DialogTitleStyled = styled(DialogTitle)({
  textAlign: "center",
  fontSize: 30,
  color: "#ff4500",
});

export const CheckIconStyled = styled(CheckCircleIcon)({
  fontSize: 80,
  color: "rgb(255 69 0 / 78%)",
});

export const AccordionTitle = styled(Typography)({
  color: "#ff4500",
});

export const IconWrapper = styled(Box)({
  color: "#ff4500",
  fontSize: "large",
  display: "flex", // Use flexbox for centering
  justifyContent: "center", // Center horizontally
  alignItems: "center", // Center vertically
  height: "50px", // Reduced height from 100px to 50px
});

export const ContactCard = styled(Box)({
  marginTop: "0.5rem", // Reduced margin from 1rem to 0.5rem
  textAlign: "center",
});

export const FormWrapper = styled(Box)({
  marginTop: "2rem", // Matches `mt={2}`
  marginBottom: "2rem", // Matches `mb={8}`
});

export const TicketMessage = styled(Typography)({
  marginTop: "1rem", // Matches `mt={2}`
  fontSize: "20px",
  textAlign: "center",
});

