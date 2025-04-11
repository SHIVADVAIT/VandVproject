import React from 'react';
import { Box, List, Paper, Typography } from '@mui/material';
import { Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import './ModuleList.css';

const ModuleList = ({ course, selectedModule, moduleTimeSpent, onModuleSelect, canProceed }) => {
  const handleModuleClick = (index) => {
    // Allow going back to previous modules
    if (index < selectedModule) {
      onModuleSelect(index);
      return;
    }

    // For current or next modules, check timing restrictions
    if (index === selectedModule) {
      return; // Already on this module
    }

    // For next module, check if current module's time requirement is met
    if (index === selectedModule + 1) {
      if (!canProceed) {
        toast.error('Please complete the minimum reading time (30s) for the current module');
        return;
      }
      if (!moduleTimeSpent[selectedModule]) {
        toast.error('Please complete the current module first');
        return;
      }
    }

    // For modules further ahead, check if all previous modules are completed
    if (index > selectedModule + 1) {
      const allPreviousCompleted = Array.from({ length: index }, (_, i) => i)
        .every(i => moduleTimeSpent[i]);
      
      if (!allPreviousCompleted) {
        toast.error('Please complete previous modules first');
        return;
      }
    }

    onModuleSelect(index);
  };

  return (
    <Box className="module-list-container">
      <Typography variant="h6" className="module-list-title">Course Modules</Typography>
      <List className="module-list">
        {course.modules.map((module, index) => {
          const isCompleted = moduleTimeSpent[index];
          const isCurrentModule = selectedModule === index;
          const canAccess = index <= selectedModule || (index === selectedModule + 1 && canProceed && moduleTimeSpent[selectedModule]);

          return (
            <Paper
              key={index}
              className={`module-item ${isCurrentModule ? 'selected' : ''} ${!canAccess ? 'disabled' : ''} ${isCompleted ? 'completed' : ''}`}
              elevation={0}
              onClick={() => handleModuleClick(index)}
            >
              <Typography variant="subtitle2" className={`module-title ${isCurrentModule ? 'bold' : ''}`}>
                {module}
              </Typography>
              <Box className="module-info">
                <Box className="time-info">
                  <Clock size={14} />
                  <Typography variant="caption" className="module-time">
                    Min. reading time: 30s
                  </Typography>
                </Box>
                {isCompleted && (
                  <Typography variant="caption" className="completed-text">
                    Completed
                  </Typography>
                )}
              </Box>
            </Paper>
          );
        })}
      </List>
    </Box>
  );
};

export default ModuleList;
