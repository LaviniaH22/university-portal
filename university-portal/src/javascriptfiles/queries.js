import { executeQuery } from './database.js';

function normalizeCourseNumber(courseNumber) {
  return String(courseNumber ?? '').trim().replace(/\s+/g, ' ').toUpperCase();
}

export function getProfessorClasses(ssn) {
  return executeQuery(
    `SELECT
       s.course_number || ':' || s.section_number AS id,
       c.course_title AS courseTitle,
       s.classroom AS room,
       s.meeting_days AS days,
       s.start_time || ' - ' || s.end_time AS times
     FROM Sections AS s
     JOIN Courses AS c ON c.course_number = s.course_number
     WHERE s.professor_ssn = ?
     ORDER BY s.course_number, s.section_number`,
    [String(ssn ?? '').trim()],
  );
}

export function getGradeDistribution(courseNumber, sectionNumber) {
  return executeQuery(
    `SELECT
       grade,
       COUNT(*) AS studentCount
     FROM Enrollments
     WHERE course_number = ?
       AND section_number = ?
       AND grade IS NOT NULL
       AND TRIM(grade) <> ''
     GROUP BY grade
     ORDER BY
       CASE grade
         WHEN 'A+' THEN 1 WHEN 'A' THEN 2 WHEN 'A-' THEN 3
         WHEN 'B+' THEN 4 WHEN 'B' THEN 5 WHEN 'B-' THEN 6
         WHEN 'C+' THEN 7 WHEN 'C' THEN 8 WHEN 'C-' THEN 9
         WHEN 'D+' THEN 10 WHEN 'D' THEN 11 WHEN 'D-' THEN 12
         WHEN 'F' THEN 13
         ELSE 14
       END,
       grade`,
    [normalizeCourseNumber(courseNumber), String(sectionNumber ?? '').trim()],
  );
}

export function getCourseSections(courseNumber) {
  return executeQuery(
    `SELECT
       s.section_number AS section,
       s.classroom AS room,
       s.meeting_days AS days,
       s.start_time || ' - ' || s.end_time AS times,
       COUNT(e.cwid) AS enrolled
     FROM Sections AS s
     LEFT JOIN Enrollments AS e
       ON e.course_number = s.course_number
       AND e.section_number = s.section_number
     WHERE s.course_number = ?
     GROUP BY
       s.course_number, s.section_number, s.classroom,
       s.meeting_days, s.start_time, s.end_time
     ORDER BY s.section_number`,
    [normalizeCourseNumber(courseNumber)],
  );
}

export function getStudentHistory(cwid) {
  return executeQuery(
    `SELECT
       e.course_number || ':' || e.section_number AS id,
       c.course_title AS courseTitle,
       e.grade
     FROM Enrollments AS e
     JOIN Courses AS c ON c.course_number = e.course_number
     WHERE e.cwid = ?
     ORDER BY e.course_number, e.section_number`,
    [String(cwid ?? '').trim()],
  );
}
