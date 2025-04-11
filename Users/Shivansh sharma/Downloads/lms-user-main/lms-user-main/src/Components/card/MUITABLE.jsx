import React, { useState, useEffect, useRef, forwardRef } from "react";
import {
  Grid,
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CardContent,





    TablePagination,
    
} from '@mui/material';
 
import { CommanTableContain, PaginationContain } from "../../style/table";
 
import 'react-toastify/dist/ReactToastify.css';
 

const AddUser = () => {
  
  const [previewData, setPreviewData] = useState(null);
  const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [search, setSearch] = useState("");
    const [columnWidths, setColumnWidths] = useState([]);
    const headerRefs = useRef([]);

    const staticData = [
      { name: "John Doe", age: 28, image: "https://via.placeholder.com/150" },
      { name: "Jane Smith", age: 34, image: "https://via.placeholder.com/150" },
      { name: "Alice Johnson", age: 25, image: "https://via.placeholder.com/150" },
      { name: "Bob Brown", age: 40, image: "https://via.placeholder.com/150" },
      { name: "Charlie White", age: 30, image: "https://via.placeholder.com/150" },
    ];

    const staticHeaders = [
      { id: "User ID", label: "User ID" },
      { id: "Name", label: "Name" },
      { id: "Phone", label: "Phone", mediaModal: true },
      { id: "Email", label: "Email" },
      { id: "Status", label: "Status" },


    ];



    const filteredData = staticData.filter((row) =>
      staticHeaders.some((header) =>
        row[header.id]?.toString().toLowerCase().includes(search.toLowerCase())
      )
    );





    // Pagination handling
    const handleChangePage = (event, newPage) => {
      setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
      const value = parseInt(event.target.value, 10);
      if ([10, 25, 50, 100].includes(value)) {
        setRowsPerPage(value);
      }
      setPage(0); // Reset to the first page when changing rows per page
    };


    


   

  const paginatedData = filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

   

   

  return (
    <CommanTableContain>
    <div style={{ marginBottom: "16px" }}>

    </div>

    {/* Table */}
    <TableContainer>
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            {staticHeaders.map((header, index) => {
              const leftPosition = columnWidths
                .slice(0, index)
                .reduce((acc, width) => acc + width, 0);
              return (
                <TableCell
                  key={header.id}
                  ref={(el) => (headerRefs.current[index] = el)} // Store refs for measuring width
                  sx={{
                    position: "sticky",
                    left: header.sticky ? `${leftPosition}px` : "auto",
                    zIndex: 3,
                    backgroundColor: "white",
                  }}
                >
                  {header.label}
                </TableCell>
              );
            })}
          </TableRow>
        </TableHead>

        <TableBody>
{previewData.map((row, rowIndex) => (
<TableRow key={rowIndex}>
{/* Row Number */}


{/* User ID */}
<TableCell sx={{
position: "static", zIndex: 2, backgroundColor: "white", textOverflow: "ellipsis", whiteSpace: "nowrap", overflow: "hidden"
}}>
{row.user_id}
</TableCell>

{/* Name */}
<TableCell sx={{
position: "static", zIndex: 2, backgroundColor: "white", textOverflow: "ellipsis", whiteSpace: "nowrap", overflow: "hidden"
}}>
{row.name}
</TableCell>

{/* Phone Number */}
<TableCell sx={{
position: "static", zIndex: 2, backgroundColor: "white", textOverflow: "ellipsis", whiteSpace: "nowrap", overflow: "hidden"
}}>
{row.phone_no}
</TableCell>

{/* Email ID */}
<TableCell sx={{
position: "static", zIndex: 2, backgroundColor: "white", textOverflow: "ellipsis", whiteSpace: "nowrap", overflow: "hidden"
}}>
{row.email_id}
</TableCell>

{/* Status */}
<TableCell sx={{
position: "static", zIndex: 2, backgroundColor: "white", textOverflow: "ellipsis", whiteSpace: "nowrap", overflow: "hidden"
}}>
{row.status}
</TableCell>
</TableRow>
))}
</TableBody>

      </Table>
    </TableContainer>

    {/* Pagination */}
    <PaginationContain>
      <TablePagination
        component="div"
        count={filteredData.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </PaginationContain>
  </CommanTableContain>

     
  );
};

export default AddUser;