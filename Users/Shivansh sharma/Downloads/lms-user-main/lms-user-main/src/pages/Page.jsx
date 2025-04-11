import React, { useState, useRef, useEffect } from 'react';
import { TableBody, TableCell, TableHead, TableRow, Table, TableContainer, TablePagination } from '@mui/material';
import { CommanTableContain, PaginationContain } from "../style/Page";

const Page = () => {
  const [page, setPage] = useState(0); // Current page state
  const [rowsPerPage, setRowsPerPage] = useState(10); // Rows per page state
  const [showPaginationBorder, setShowPaginationBorder] = useState(false); // State to control the pagination border
  const tableContainerRef = useRef(null);

  // Static users data
  const users = [
    { id: 1, user_id: "U001", name: "John Doe", phone_no: "1234567890", email_id: "john@example.com", status: "Active" },
    { id: 2, user_id: "U002", name: "Jane Smith", phone_no: "9876543210", email_id: "jane@example.com", status: "Inactive" },
    { id: 3, user_id: "U003", name: "Alice Johnson", phone_no: "4567891230", email_id: "alice@example.com", status: "Active" },
    { id: 4, user_id: "U004", name: "Bob Brown", phone_no: "7891234560", email_id: "bob@example.com", status: "Inactive" },
    { id: 5, user_id: "U005", name: "Charlie White", phone_no: "3216549870", email_id: "charlie@example.com", status: "Active" },
  ];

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
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell>S.No.</TableCell>
            <TableCell>User ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell className='small'>Email</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">
                No users are present.
              </TableCell>
            </TableRow>
          ) : (
            filteredData.map((user, index) => (
              <TableRow key={user.id}>
                <TableCell>{index + 1 + page * rowsPerPage}</TableCell>
                <TableCell>{user.user_id}</TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.phone_no}</TableCell>
                <TableCell className="small">{user.email_id}</TableCell>
                <TableCell>{user.status}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </CommanTableContain>
  );
};

export default Page;