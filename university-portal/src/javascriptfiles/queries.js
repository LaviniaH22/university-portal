import { executeQuery } from './database.js';

function normalizeCourseNumber(courseNumber) {
  return String(courseNumber ?? '').trim().replace(/\s+/g, ' ').toUpperCase();
}

export async function getProfessorClasses(ssn) {
  const rows = await executeQuery(
    `SELECT
       Sections.course_number,
       Sections.section_number,
       Courses.course_title,
       Sections.classroom,
       Sections.meeting_days,
       Sections.start_time,
       Sections.end_time
     FROM Sections
     JOIN Courses ON Courses.course_number = Sections.course_number
     WHERE Sections.professor_ssn = ?
     ORDER BY Sections.course_number, Sections.section_number`,
    [String(ssn ?? '').trim()],
  );

  // Format each result for the existing table.
  return rows.map((row) => ({
    id: row.course_number + ':' + row.section_number,
    courseTitle: row.course_title,
    room: row.classroom,
    days: row.meeting_days,
    times: row.start_time + ' - ' + row.end_time,
  }));
}

export async function getGradeDistribution(courseNumber, sectionNumber) {
  const rows = await executeQuery(
    `SELECT
       grade,
       COUNT(*) AS studentCount
     FROM Enrollments
     WHERE course_number = ?
       AND section_number = ?
       AND grade IS NOT NULL
       AND TRIM(grade) <> ''
     GROUP BY grade
     ORDER BY grade`,
    [normalizeCourseNumber(courseNumber), String(sectionNumber ?? '').trim()],
  );

  // Show grades from highest to lowest after the query finishes.
  const gradeOrder = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'F'];
  rows.sort((first, second) => {
    let firstPosition = gradeOrder.indexOf(first.grade);
    let secondPosition = gradeOrder.indexOf(second.grade);

    // Put any other grade labels at the end.
    if (firstPosition === -1) firstPosition = gradeOrder.length;
    if (secondPosition === -1) secondPosition = gradeOrder.length;

    return firstPosition - secondPosition;
  });

  return rows;
}

export async function getCourseSections(courseNumber) {
  const rows = await executeQuery(
    `SELECT
       Sections.section_number,
       Sections.classroom,
       Sections.meeting_days,
       Sections.start_time,
       Sections.end_time,
       COUNT(Enrollments.cwid) AS enrolled
     FROM Sections
     LEFT JOIN Enrollments
       ON Enrollments.course_number = Sections.course_number
       AND Enrollments.section_number = Sections.section_number
     WHERE Sections.course_number = ?
     GROUP BY
       Sections.course_number, Sections.section_number, Sections.classroom,
       Sections.meeting_days, Sections.start_time, Sections.end_time
     ORDER BY Sections.section_number`,
    [normalizeCourseNumber(courseNumber)],
  );

  // Format each result for the existing table.
  return rows.map((row) => ({
    section: row.section_number,
    room: row.classroom,
    days: row.meeting_days,
    times: row.start_time + ' - ' + row.end_time,
    enrolled: row.enrolled,
  }));
}

export async function getStudentHistory(cwid) {
  const rows = await executeQuery(
    `SELECT
       Enrollments.course_number,
       Enrollments.section_number,
       Courses.course_title,
       Enrollments.grade
     FROM Enrollments
     JOIN Courses ON Courses.course_number = Enrollments.course_number
     WHERE Enrollments.cwid = ?
     ORDER BY Enrollments.course_number, Enrollments.section_number`,
    [String(cwid ?? '').trim()],
  );

  // Format each result for the existing table.
  return rows.map((row) => ({
    id: row.course_number + ':' + row.section_number,
    courseTitle: row.course_title,
    grade: row.grade,
  }));
}
