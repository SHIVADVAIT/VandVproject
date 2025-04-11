import React from 'react';
import { AlertCircle, BookOpen, Eye } from 'lucide-react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton
} from '@mui/material';
import './CourseCard.css';

const CourseCard = ({ course, onNotifyMe, onEnroll, onCourseDetails }) => {
  return (
    <Card className="course-card">
      <CardContent className="course-card-content">
        <Typography variant="h6" component="h3" gutterBottom className="course-title">
          {course.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" className="course-description">
          {course.description}
        </Typography>
        <Box className="course-footer">
          <Typography variant="caption" color="text.secondary">
            {course.duration}
          </Typography>
          {course.enrolled && course.progress > 0 && (
            <Typography variant="caption" color="text.secondary">
              {course.progress}% Complete
            </Typography>
          )}
        </Box>
      </CardContent>

      <CardActions className="course-card-actions">
        {course.status === 'upcoming' ? (
          <Button fullWidth variant="contained" startIcon={<AlertCircle size={16} />} onClick={() => onNotifyMe(course)} className="notify-button">
            Notify Me
          </Button>
        ) : course.enrolled ? (
          <Box className="action-buttons">
            <Button variant="contained" startIcon={<BookOpen size={16} />} onClick={() => onCourseDetails(course, false)} className="course-action-button">
              {course.hasStartedLearning ? 'Continue' : 'Start'}
            </Button>
            <IconButton onClick={() => onCourseDetails(course, true)} className="course-icon-button">
              <Eye size={18} />
            </IconButton>
          </Box>
        ) : (
          <Box className="action-buttons">
            <Button variant="contained" startIcon={<BookOpen size={16} />} onClick={() => onEnroll(course.id)} className="course-action-button">
              Enroll Now
            </Button>
            <IconButton onClick={() => onCourseDetails(course, true)} className="course-icon-button">
              <Eye size={18} />
            </IconButton>
          </Box>
        )}
      </CardActions>
    </Card>
  );
};

export default CourseCard;
