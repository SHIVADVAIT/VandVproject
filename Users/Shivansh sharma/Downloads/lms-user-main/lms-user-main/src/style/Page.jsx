import { Box, Button, TableContainer, TextField } from "@mui/material";
import { styled, textTransform } from "@mui/system";
import { Colors } from "../style/theme/index";
import { yellow } from "@mui/material/colors";

export const AddButtonContainer = styled(Box)(() => ({
  display: "flex",
  justifyContent: "flex-end",
  marginBottom: "16px", // Matches `mb={2}` (2 * 8px = 16px)
}));

export const CommanTableContain = styled(TableContainer)(() => ({
  maxHeight: "400px", // Set the maximum height for the table container
  overflowY: "auto", // Enable vertical scrolling
  overflowX: "auto", // Enable horizontal scrolling
  border: "1px solid rgba(224, 224, 224, 1)", // Add a border around the table
  borderRadius: "5px", // Optional: Add rounded corners
  marginTop: "10px",
  "& table": {
    width: "100%", // Ensure the table takes up the full width
    borderCollapse: "collapse", // Ensure borders collapse for a cleaner look
  },
  "& table th, & table td": {
    border: "1px solid rgba(224, 224, 224, 1)", // Add borders to all cells
    textAlign: "center", // Center-align text in all cells
  },
  "& .small": {
    fontSize: "12px", // Make the font smaller for the "Email" column
    width: "150px", // Adjust the width of the "Email" column
    whiteSpace: "nowrap", // Prevent text wrapping
    textTransform: "none", // Ensure the text is not capitalized
  },
  "& table thead th": {
    position: "sticky", // Make the header sticky
    top: 0, // Stick to the top
    zIndex: 3, // Ensure it stays above other elements
    backgroundColor: "#bec4cb", // Background color for the header
    color: "#000", // Header text color
    fontWeight: "bold", // Make the header font bold
    borderBottom: "1px solid rgba(224, 224, 224, 1)", // Add a bottom border
    textAlign: "center", // Center-align the header text
  },
  "& table tbody td:first-of-type, & table thead th:first-of-type": {
    position: "sticky", // Make the first column sticky
    left: 0, // Stick to the left
    zIndex: 2, // Ensure it stays above other elements
    backgroundColor: "#f9f9f9", // Background color for the sticky column
  },
}));

export const SmartSearchContain = styled(Box)(() => ({
  width: "200px",
  position: "relative",
  "& .MuiFormControl-root": {
    margin: "0 2px",
  },
  "& label": {
    fontSize: "12px",
  },
  paddingRight: "25px",
  "& input": {
    fontSize: "12px",
    paddingRight: "25px",
    backgroundColor: "#fff",
    "&::placeholder": {
      fontSize: "12px",
    },
  },
  "& svg": {
    position: "absolute",
    right: "3px",
    top: "7px",
    color: Colors.light_gray,
  },
}));

export const PaginationContain = styled(Box)(() => ({
  borderBottom: "1px solid rgba(224, 224, 224, 1)", 
  borderRight: "1px solid rgba(224, 224, 224, 1)",
  borderLeft: "1px solid rgba(224, 224, 224, 1)",
  // Add a border around the entire pagination
  borderRadius: "5px", // Optional: Add rounded corners
  padding: "0.2px 0", // Reduce vertical padding to decrease height
  "& .MuiTablePagination-select": {
    zIndex: 11,
  },
}));

export const PdfButton = styled(Button)(() => ({
  backgroundColor: "transparent",
  minWidth: "30px",
  borderRadius: "5px",
  color: Colors.pending,
}));

export const ContainerCustom = styled(Box)(() => ({
  display: "flex",
  justifyContent: "end",
  alignItems: "center",
  backgroundColor: "#f5f5f5",
  marginBottom: "10px",
  padding: "0",
  borderRadius: "5px",
}));

export const TableModal = styled(Box)(() => ({
  maxWidth: "550px",
  width: "100%",
  maxHeight: "500px",
  backgroundColor: Colors.white,
  display: "flex",
  flexDirection: "column",
  "& .ModalHeader": {
    backgroundColor: Colors.primary,
    color: Colors.white,
    fontSize: "14px",
    position: "relative",
    padding: "15px",
    "& .Title": {
      paddingRight: "30px",
    },
    "& .CloseButton": {
      position: "absolute",
      right: "5px",
      top: "8px",
      width: "30px",
      height: "30px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "transparent",
      color: Colors.white,
      "& svg": {
        color: "inherit",
      },
    },
  },
  "& .ModalBody": {
    padding: "10px",
    overflow: "hidden",
    flex: "1 1 auto",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "420px",
    "& img": {
      maxWidth: "530px",
      width: "100%",
      maxHeight: "400px",
      objectFit: "contain",
    },
  },
}));

export const StatusSwitchContainer = styled(Box)(() => ({
  ' & .switch_button': { 
    backgroundColor: yellow,
  },
  display: "flex",
  alignItems: "center",
  justifyContent: "center", // Center the switch horizontally
}));

export const StyledTextField = styled(TextField)(() => ({
  width: "100%", // Ensure the input field takes up the full width of the cell
  "& .MuiInputBase-root": {
    fontSize: "1rem", // Adjust font size for a medium appearance
    padding: "10px", // Adjust padding for a medium appearance
    borderRadius: "5px", // Optional: Add rounded corners
    border: "1px solid rgba(224, 224, 224, 1)", // Optional: Add a border
  },
}));

export const IconStyles = styled(Box)(() => ({
  "& .icon-done": {
    color: "green",
    cursor: "pointer",
    fontSize: "20px", // Adjust the size if needed
  },
  "& .icon-close": {
    color: "red",
    cursor: "pointer",
    fontSize: "20px", // Adjust the size if needed
  },
  "& .icon-edit": {
    color: "blue",
    cursor: "pointer",
    fontSize: "20px", // Adjust the size if needed
  },
  "& .icon-delete": {
    color: "red",
    cursor: "pointer",
    fontSize: "20px", // Adjust the size if needed
  },
}));