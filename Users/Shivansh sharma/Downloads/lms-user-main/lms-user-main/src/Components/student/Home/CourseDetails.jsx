import React, { useState, useEffect } from 'react';
import { HomeIcon, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  Box,
  Typography,
  Breadcrumbs,
  Link,
  Button,
  IconButton,
  LinearProgress,
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ModuleList from './ModuleList';
import './CourseDetails.css'; // Import CSS file

const CourseDetails = ({
  course,
  selectedModule,
  moduleTimeSpent,
  onModuleSelect,
  onBack
}) => {
  const [timeRemaining, setTimeRemaining] = useState(30); // 30 seconds timer
  const [canProceed, setCanProceed] = useState(false);

  useEffect(() => {
    // Reset timer when module changes
    setTimeRemaining(30);
    setCanProceed(false);
    
    // Start countdown
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanProceed(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [selectedModule]);

  const handleNextModule = () => {
    if (canProceed && selectedModule < course.modules.length - 1) {
      // Update moduleTimeSpent for the current module before moving to next
      const updatedTimeSpent = { ...moduleTimeSpent };
      updatedTimeSpent[selectedModule] = true;
      onModuleSelect(selectedModule + 1, updatedTimeSpent);
    }
  };

  const handlePreviousModule = () => {
    if (selectedModule > 0) {
      onModuleSelect(selectedModule - 1);
    }
  };

  return (
    <Box className="course-details-container">
      {/* Header */}
      <Box className="course-details-header">
        <Box className="header-content">
          <IconButton 
            onClick={onBack}
            className="back-button"
          >
            <ArrowLeft size={20} />
          </IconButton>
          
          <Box className="title-section">
            <Typography variant="h5" component="h2" className="course-title">
              {course.title}
            </Typography>
            <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb">
              <Link component="button" variant="body2" onClick={onBack} className="breadcrumb-link">
                <Box className="breadcrumb-container">
                  <HomeIcon size={16} />
                  <Box component="span">Home</Box>
                </Box>
              </Link>
              <Typography color="text.primary" className="breadcrumb-link">
                {course.title}
              </Typography>
              <Typography color="text.primary">
                {course.modules[selectedModule]?.split(':')[0] || 'Module'}
              </Typography>
            </Breadcrumbs>
          </Box>
          <Box className="timer-container">
            <Typography className="timer-display">
              {timeRemaining}s
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Content area */}
      <Box className="course-details-content">
        <ModuleList
          course={course}
          selectedModule={selectedModule}
          moduleTimeSpent={moduleTimeSpent}
          onModuleSelect={onModuleSelect}
          canProceed={canProceed}
        />

        {/* Right side - PDF viewer */}
        <Box className="course-details-right">
          <Typography variant="h6" gutterBottom>
            {course.modules[selectedModule]}
          </Typography>
          <Box className="iframe-container">
            <iframe
              src={course.pdfUrl}
              title={course.modules[selectedModule]}
            />
          </Box>
          
          {/* Navigation Buttons */}
          <Box className="bottom-navigation">
            <Box className="navigation-buttons">
              <Button
                onClick={handlePreviousModule}
                disabled={selectedModule === 0}
                startIcon={<ArrowLeft size={16} />}
                variant="outlined"
              >
                Previous
              </Button>
              <Button
                onClick={handleNextModule}
                disabled={!canProceed || selectedModule === course.modules.length - 1}
                endIcon={<ArrowRight size={16} />}
                variant="contained"
              >
                Next
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default CourseDetails;
