import React, { useEffect, useState, useRef } from 'react';
import { TableBody, TableCell, TableHead, TableRow, Table, TableContainer, TablePagination } from '@mui/material';
import { CommanTableContain, PaginationContain } from "./Table";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0); // Current page state
  const [rowsPerPage, setRowsPerPage] = useState(5); // Rows per page state
  const [showPaginationBorder, setShowPaginationBorder] = useState(false); // State to control the pagination border
  const tableContainerRef = useRef(null);

  const staticHeaders = [
    { id: "User ID", label: "User ID" },
    { id: "Name", label: "Name" },
    { id: "Phone", label: "Phone", mediaModal: true },
    { id: "Email", label: "Email" },
    { id: "Status", label: "Status" },
    { id: "Father's Name", label: "Father's Name" },
  ];

  // Sample users data
  useEffect(() => {
    const sampleUsers = [
      { id: 1, name: "John Doe", phone: "1234567890", email: "john.doe@example.com", status: "active" },
      { id: 2, name: "Jane Smith", phone: "0987654321", email: "jane.smith@example.com", status: "inactive" },
      { id: 3, name: "Alice Johnson", phone: "1122334455", email: "alice.johnson@example.com", status: "active" },
      { id: 4, name: "Bob Brown", phone: "2233445566", email: "bob.brown@example.com", status: "active" },
      { id: 5, name: "Charlie Davis", phone: "3344556677", email: "charlie.davis@example.com", status: "inactive" },
      { id: 6, name: "David Wilson", phone: "4455667788", email: "david.wilson@example.com", status: "active" },
      { id: 7, name: "Eva White", phone: "5566778899", email: "eva.white@example.com", status: "inactive" },
      { id: 8, name: "Frank Green", phone: "6677889900", email: "frank.green@example.com", status: "active" },
      { id: 9, name: "Grace King", phone: "7788990011", email: "grace.king@example.com", status: "inactive" },
      { id: 10, name: "Henry Lee", phone: "8899001122", email: "henry.lee@example.com", status: "active" },
      { id: 11, name: "Ivy Adams", phone: "9900112233", email: "ivy.adams@example.com", status: "active" },
      { id: 12, name: "Jackie Turner", phone: "1231231234", email: "jackie.turner@example.com", status: "inactive" },
      { id: 13, name: "Liam Harris", phone: "3213214321", email: "liam.harris@example.com", status: "active" },
      { id: 14, name: "Megan Clark", phone: "4324325432", email: "megan.clark@example.com", status: "inactive" },
      { id: 15, name: "Nina Martinez", phone: "5435436543", email: "nina.martinez@example.com", status: "active" },
    ];
    setUsers(sampleUsers);
  }, []);

  // Pagination functions
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to the first page when rows per page changes
  };

  // Paginated data
  const filteredData = users.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  // Check if vertical scrollbar is visible and update pagination border visibility
  useEffect(() => {
    const tableContainer = tableContainerRef.current;
    if (tableContainer) {
      const isVerticalScrollVisible = tableContainer.scrollHeight > tableContainer.clientHeight;
      setShowPaginationBorder(isVerticalScrollVisible);
    }
  }, [filteredData, rowsPerPage, page]);

  return (
    <CommanTableContain>
      <TableContainer 
        ref={tableContainerRef}
        style={{ 
          maxHeight: "400px", // Set the maximum height for vertical scroll
          overflowY: "auto",  // Enable vertical scroll
          overflowX: "auto",  // Enable horizontal scroll
          borderBottom: '2px solid #ddd', // Add bottom border to container (optional)
          position: 'relative',  // Ensure the position is relative to allow sticky headers
        }}
      >
        <Table stickyHeader sx={{ borderCollapse: 'collapse', width: '100%' }}>
          <TableHead>
            <TableRow sx={{ borderBottom: '2px solid #ddd' }}>
              {/* Sticky "ID" column header */}
              <TableCell
                sx={{
                  position: "sticky",
                  left: 0,  // Sticky on the left
                  zIndex: 3,  // Ensure it stays above the rest of the content
                  backgroundColor: "white", // White background for better visibility
                  width: "100px", // Adjust column width
                  borderRight: '1px solid #ddd', // Add border to the right of the first column
                  borderBottom: '2px solid #ddd', // Add bottom border to sticky first column
                  boxShadow: '4px 0px 10px rgba(0, 0, 0, 0.1)', // Add a shadow to make sure it is visually separated
                }}
              >
                S. no.
              </TableCell>
              {/* Other table headers */}
              {staticHeaders.map((header) => (
                <TableCell
                  key={header.id}
                  sx={{
                    position: "sticky",
                    top: 0,  // Stick to the top of the table
                    zIndex: 2,  // Less priority than the sticky "S. no." column
                    backgroundColor: "white",
                    borderBottom: '2px solid #ddd', // Add bottom border for header
                    boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)', // Add shadow to header for separation
                  }}
                >
                  {header.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredData.map((user, rowIndex) => (
              <TableRow key={user.id} sx={{ borderBottom: '1px solid #ddd' }}>
                {/* Sticky "ID" column in body */}
                <TableCell
                  sx={{
                    position: "sticky",
                    left: 0,  // Keep it fixed on the left side
                    zIndex: 2,  // Ensure the ID column stays above other rows
                    backgroundColor: "white",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    borderRight: '1px solid #ddd', // Add border to the right of the first column
                    borderBottom: '1px solid #ddd', // Add bottom border to the sticky first column
                    boxShadow: '4px 0px 10px rgba(0, 0, 0, 0.1)', // Add shadow to the sticky column
                  }}
                >
                  {page * rowsPerPage + rowIndex + 1}
                </TableCell>
                <TableCell
                  sx={{
                    position: "static",  // Non-sticky columns
                    backgroundColor: "white",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    borderRight: '1px solid #ddd', // Add border to each column
                  }}
                >
                  {user.id}
                </TableCell>
                <TableCell
                  sx={{
                    position: "static",
                    backgroundColor: "white",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    borderRight: '1px solid #ddd', // Add border to each column
                  }}
                >
                  {user.name}
                </TableCell>
                <TableCell
                  sx={{
                    position: "static",
                    backgroundColor: "white",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    borderRight: '1px solid #ddd', // Add border to each column
                  }}
                >
                  {user.phone}
                </TableCell>
                <TableCell
                  sx={{
                    position: "static",
                    backgroundColor: "white",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    borderRight: '1px solid #ddd', // Add border to each column
                  }}
                >
                  {user.email}
                </TableCell>
                <TableCell
                  sx={{
                    position: "static",
                    backgroundColor: "white",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                >
                  {user.status}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination Component with conditional top border */}
      <PaginationContain sx={{ borderTop: showPaginationBorder ? '2px solid #ddd' : 'none' }}>
        <TablePagination
          component="div"
          count={users.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </PaginationContain>
    </CommanTableContain>
  );
};

export default UserList;
