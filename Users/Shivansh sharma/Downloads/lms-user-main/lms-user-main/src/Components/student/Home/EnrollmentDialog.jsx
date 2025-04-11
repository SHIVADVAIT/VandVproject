import React from "react";
import { BookOpen } from "lucide-react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import "./EnrollmentDialog.css";

const EnrollmentDialog = ({ open, onClose, course, onStartLearning }) => {
  const handleStartLearning = () => {
    onStartLearning(course);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: 2,
          p: 2,
          maxWidth: "400px",
        },
      }}
    >
      <DialogTitle
        sx={{
          textAlign: "center",
          position: "relative",
          pb: 2,
        }}
      >
        {/* ✅ Fixed: Changed component="h2" to component="div" */}
        <Typography variant="h6" component="div" fontWeight="bold" color="#ff4500">
          Successfully Enrolled!
        </Typography>
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            padding: "4px",
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Box className="dialog-content">
          <Box className="icon-container">
            <BookOpen size={40} color="#ff4500" />
          </Box>
          <Typography variant="body1" paragraph>
            You have successfully enrolled in:
          </Typography>
          {/* ✅ Ensured course title is wrapped properly without nesting issues */}
          <Typography variant="h6" component="div" className="course-title">
            {course?.title || "Course Title"}
          </Typography>
          <Typography variant="body2" className="course-duration">
            Duration: {course?.duration || "N/A"}
          </Typography>
        </Box>
        <Button
          fullWidth
          variant="contained"
          onClick={handleStartLearning}
          className="start-learning-button"
        >
          {course?.hasStartedLearning ? "Continue Learning" : "Start Learning Now"}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default EnrollmentDialog;
