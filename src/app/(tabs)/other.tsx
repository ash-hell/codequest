// Courses that are neither code nor a language (UI/UX, imported topics like chess or philosophy).
import { ScrollView } from 'react-native';
import { CourseCards } from '../../components/CourseCards';
import { useCourses } from '../../lib/course-store';

export default function Other() {
  const courses = useCourses().filter((c) => c.category === 'other');
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20, gap: 18 }}>
      <CourseCards courses={courses} />
    </ScrollView>
  );
}
