import { styled } from "@mui/material/styles";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  ListItem,
  Button,
  TextField,
  DialogTitle,
  Grid,
} from "@mui/material";

// Container for the entire dashboard
export const StyledContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  backgroundColor: "#f9f9f9",
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[1],
}));

// Typography for headings
export const StyledTypography = styled(Typography)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontWeight: theme.typography.fontWeightBold,
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(2),
}));

// Tabs container
export const StyledTabs = styled(Tabs)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  borderBottom: `1px solid ${theme.palette.divider}`,
}));

// Individual tab
export const StyledTab = styled(Tab)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontWeight: theme.typography.fontWeightMedium,
  color: theme.palette.text.secondary,
  textTransform: "none",
  "&.Mui-selected": {
    color: theme.palette.primary.main,
    fontWeight: theme.typography.fontWeightBold,
  },
}));

// List item for tickets
export const StyledListItem = styled(ListItem)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: theme.spacing(1.5),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
  marginBottom: theme.spacing(1),
  backgroundColor: theme.palette.background.paper,
  transition: "box-shadow 0.3s ease",
  "&:hover": {
    boxShadow: theme.shadows[2],
  },
}));

// Button for actions
export const StyledButton = styled(Button)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontSize: theme.typography.pxToRem(14),
  color: theme.palette.primary.main,
  textTransform: "none",
  padding: theme.spacing(0.5, 1.5),
  border: `1px solid ${theme.palette.primary.main}`,
  borderRadius: theme.shape.borderRadius,
  transition: "background-color 0.3s ease, color 0.3s ease",
  "&:hover": {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
  },
}));

// Box for ticket details
export const StyledBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
}));

// Modal typography for ticket details
export const ModalTypography = styled(Typography)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontSize: theme.typography.pxToRem(14),
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(1),
}));

// Dialog title for modals
export const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontWeight: theme.typography.fontWeightBold,
  fontSize: theme.typography.pxToRem(18),
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(2),
}));

// Filter box for dropdowns
export const StyledFilterBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(8),
}));

// TextField for filters
export const StyledTextField = styled(TextField)(({ theme }) => ({
  width: "200px",
}));

// Chart container
export const StyledDashboardChartsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  marginTop: theme.spacing(4),
}));

// Bar chart container
export const StyledBarChartBox = styled(Box)(({ theme }) => ({
  flex: 1,
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[1],
  marginRight: theme.spacing(2),
  [theme.breakpoints.down("sm")]: {
    marginRight: 0,
    marginBottom: theme.spacing(2),
  },
  "& canvas": {
    maxWidth: "100%",
    height: "200px", // Decreased height for a smaller bar graph
  },
}));

// Pie chart container
export const StyledPieChartBox = styled(Box)(({ theme }) => ({
  flex: 1,
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[1],
  overflow: "hidden", // Prevent content overflow
  "& canvas": {
    maxWidth: "100%",
    height: "auto",
  },
}));

// Inner box for pie chart
export const StyledPieChartInnerBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
}));

// Chart title
export const StyledChartTitle = styled(Typography)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontWeight: theme.typography.fontWeightBold,
  fontSize: theme.typography.pxToRem(16),
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(2),
}));

// Remarks field for modal
export const StyledRemarksField = styled(TextField)(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontSize: theme.typography.pxToRem(14),
  color: theme.palette.text.primary,
  marginTop: theme.spacing(2),
}));

// Diagram container for charts
export const StyledDiagram = styled(Box)(({ theme }) => ({
  height: "250px", // Decreased height for the chart
  maxWidth: "100%", // Ensure the chart scales responsively
  overflow: "hidden", // Prevent the chart from overflowing its container
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
}));

// Grid container for charts
export const StyledGridContainer = styled(Grid)(({ theme }) => ({
  marginTop: theme.spacing(3),
  gap: theme.spacing(1),
}));

// Styled Grid Item
export const StyledGridItem = styled(Grid)(({ theme }) => ({
  flex: 1,
}));