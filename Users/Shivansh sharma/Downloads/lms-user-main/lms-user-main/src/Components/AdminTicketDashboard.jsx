import React, { useState, useEffect } from "react";
import {
  Typography,
  Box,
  List,
  ListItemText,
  Button,
  Dialog,
  DialogContent,
  DialogActions,
  MenuItem,
  Grid,
} from "@mui/material";
import {
  StyledContainer,
  StyledTypography,
  StyledTabs,
  StyledTab,
  StyledListItem,
  StyledButton,
  StyledBox,
  ModalTypography,
  StyledDialogTitle,
  StyledFilterBox,
  StyledTextField,
  StyledBarChartBox,
  StyledPieChartBox,
  StyledChartTitle,
  StyledDiagram,
  StyledGridItem, // Import the new styled component
} from "../Components/AdminTicketDashboardStyles";
import { Bar, Pie } from "react-chartjs-2";
import {
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Chart as ChartJS,
  PieController,
  ArcElement,
} from "chart.js";
import { toast, ToastContainer } from "react-toastify";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PieController, ArcElement);

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Static data for tickets
const staticTickets = [
  { ticketId: 1, status: "In-Process", createdAt: "2025-04-01T10:00:00Z", subjectType: "Login Issue", message: "Unable to login", remarks: "Investigating" },
  { ticketId: 2, status: "Resolved", createdAt: "2025-03-28T14:30:00Z", subjectType: "Payment Issue", message: "Payment not processed", remarks: "Resolved successfully" },
  { ticketId: 3, status: "In-Process", createdAt: "2025-04-02T09:15:00Z", subjectType: "Account Issue", message: "Account locked", remarks: "Pending verification" },
];

const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: "top",
      labels: {
        color: "#333",
        font: { size: 14, weight: "500" },
      },
    },
    title: {
      display: true,
      text: "Monthly Ticket Summary",
      font: { size: 18, weight: "bold" },
      color: "#222",
      padding: { top: 10, bottom: 20 },
    },
    tooltip: {
      enabled: true,
      titleFont: { size: 14 },
      bodyFont: { size: 13 },
      backgroundColor: "#f5f5f5",
      titleColor: "#333",
      bodyColor: "#444",
      borderColor: "#ccc",
      borderWidth: 1,
    },
  },
  layout: {
    padding: { left: 10, right: 10, top: 0, bottom: 10 },
  },
  scales: {
    x: {
      grid: { display: false, drawBorder: false },
      ticks: { color: "#000", font: { size: 13 } },
      barThickness: 40,
    },
    y: {
      grid: { display: false, drawBorder: false },
      ticks: { beginAtZero: true, color: "#000", font: { size: 13 }, stepSize: 1 },
    },
  },
  barPercentage: 0.5,
  categoryPercentage: 0.6,
};

function AdminTicketDashboard() {
  const [filter, setFilter] = useState(4);

  const pieData = {
    labels: ["Resolved Tickets", "Pending Tickets"],
    datasets: [
      {
        label: "Ticket Distribution",
        data: [2, 1], // Static data for resolved and pending tickets
        backgroundColor: ["#4caf50", "#ff9800"],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: ["Tickets"],
    datasets: [
      {
        label: "Resolved",
        data: [2], // Static data for resolved tickets
        backgroundColor: "#4caf50",
      },
      {
        label: "Pending",
        data: [1], // Static data for pending tickets
        backgroundColor: "#ff9800",
      },
    ],
  };

  return (
    <StyledContainer>
      <ToastContainer />
      <StyledFilterBox>
        <StyledTypography variant="h4">Admin Ticket Dashboard</StyledTypography>
        <StyledTextField
          select
          label="Filter by Month"
          value={filter}
          onChange={(e) => setFilter(Number(e.target.value))}
          variant="outlined"
          size="small"
        >
          {months.map((month, index) => (
            <MenuItem key={month} value={index + 1}>
              {month}
            </MenuItem>
          ))}
        </StyledTextField>
      </StyledFilterBox>

      <Grid container spacing={5}>
      <StyledGridItem>
          <StyledBarChartBox>
            <StyledChartTitle variant="h5">Ticket Summary</StyledChartTitle>
            <StyledDiagram>
              <Bar data={barData} options={barOptions} />
            </StyledDiagram>
          </StyledBarChartBox>
          </StyledGridItem>
        <StyledGridItem>
          <StyledPieChartBox>
            <StyledChartTitle variant="h5">Ticket Distribution</StyledChartTitle>
            <StyledDiagram>
              <Pie data={pieData} />
            </StyledDiagram>
          </StyledPieChartBox>
          </StyledGridItem>
      </Grid>
    </StyledContainer>
  );
}

export default AdminTicketDashboard;