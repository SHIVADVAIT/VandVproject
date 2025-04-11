import React from 'react';
import {
  Dialog,
  DialogContent,
  Typography,
  Box,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import './CoursePreview.css'; // Import the external CSS file

const CoursePreview = ({ course, open, onClose, onEnroll }) => {
  const isQuickView = !onEnroll; // If onEnroll is not provided, it's a quick view from eye icon

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ className: isQuickView ? 'quick-view-dialog' : 'course-dialog' }}
      BackdropProps={{ className: 'dialog-backdrop' }}
    >
      {!isQuickView && (
        <Box className="course-header">
          <Typography variant="h6">Course Overview</Typography>
          <IconButton onClick={onClose} size="small" className="close-button">
            <CloseIcon />
          </IconButton>
        </Box>
      )}

      <DialogContent className={isQuickView ? 'quick-view-content' : 'full-view-content'}>
        {isQuickView && (
          <IconButton onClick={onClose} className="close-icon">
            <CloseIcon fontSize="small" />
          </IconButton>
        )}

        {!isQuickView && (
          <Typography variant="h5" gutterBottom className="course-title">
            {course?.title}
          </Typography>
        )}

        <Box className="course-description">
          <Typography variant="body1" paragraph>
            {course?.overview}
          </Typography>
        </Box>

        {onEnroll && (
          <Box className="action-buttons">
            <IconButton onClick={onClose}></IconButton>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CoursePreview;
