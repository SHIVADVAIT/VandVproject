import React from 'react';
import { Book, Clock, BookOpen } from 'lucide-react';
import { Box, Button, Grid } from '@mui/material';
import CourseCard from './CourseCard';
import './CourseList.css';  // ✅ Importing external CSS

const CourseList = ({ courses, activeTab, onTabChange, onNotifyMe, onEnroll, onCourseDetails }) => {
  const filteredCourses = courses.filter(course => {
    if (activeTab === 'upcoming') return course.status === 'upcoming';
    if (activeTab === 'my-courses') return course.enrolled && course.status === 'active';
    if (activeTab === 'courses') return course.status === 'active';
    return false;
  });

  return (
    <Box className="course-list-container">
      {/* Tab buttons */}
      <Box className="tab-buttons">
        <Button
          className={`tab-button ${activeTab === 'courses' ? 'active' : ''}`}
          startIcon={<Book size={16} />}
          onClick={() => onTabChange('courses')}
        >
          All Courses
        </Button>

        <Button
          className={`tab-button ${activeTab === 'upcoming' ? 'active' : ''}`}
          startIcon={<Clock size={16} />}
          onClick={() => onTabChange('upcoming')}
        >
          To be Launched
        </Button>

        <Button
          className={`tab-button ${activeTab === 'my-courses' ? 'active' : ''}`}
          startIcon={<BookOpen size={16} />}
          onClick={() => onTabChange('my-courses')}
        >
          My Courses
        </Button>
      </Box>

      {/* Course Grid */}
      <Grid container spacing={2} className="course-grid">
        {filteredCourses.map(course => (
          <Grid item xs={12} sm={6} md={4} key={course.id}>
            <CourseCard
              course={course}
              onNotifyMe={onNotifyMe}
              onEnroll={onEnroll}
              onCourseDetails={onCourseDetails}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CourseList;
