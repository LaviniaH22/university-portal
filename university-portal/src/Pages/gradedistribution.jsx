import "../App.css";
import HomeLink from "../Homelink";
import { useState } from 'react';
import { getCourseSections } from '../javascriptfiles/queries.js';
function GradeDistribution() {
    const [waitIndicator, setWaitIndicator] = useState(null);
    const [gradeData, setGradeData] = useState([]);
    const handleSubmit = (e) => {
        // Get the values of the course number and section number input fields
        const storedCourseNumber = e.target.elements.courseNumber.value;
        const storedSectionNumber = e.target.elements.sectionNumber.value;
        // Prevent the default form submission behavior
        e.preventDefault();
        // Update the wait indicator to show that the search is in progress
        setWaitIndicator("Searching for grade distribution...");
        // Pass the value to the backend
        handleCallAndResponse({ courseNumber: storedCourseNumber, sectionNumber: storedSectionNumber });
    };
    const handleCallAndResponse = (query) => {
        //Call the getCourseSections function with the course number and section number
        getCourseSections(query.courseNumber, query.sectionNumber)
            .then((data) => {
                // Update the grade data state with the returned data
                setGradeData(data);
                // Update the wait indicator
                setWaitIndicator(null);
            })
            .catch((error) => {
                console.error("Error fetching grade distribution:", error);
                // Update the wait indicator
                setWaitIndicator("Error fetching grade distribution.");
            });
    };
  return (
    <main>
        <HomeLink />
        <h1 id="page-title">Courses' Grade Distributions</h1>
        <form className="searchBar" onSubmit={handleSubmit}>
            <p> Course Number</p>
            <input type="text" 
            name="courseNumber"
            placeholder="CPSC 332" 
            pattern="[A-Za-z]{3,4} [0-9]{3}[A-Za-z]?" 
            required onInvalid={
                (e) =>e.target.setCustomValidity(
                    "Invalid Format Correct to follow: AAAA ###a")}/>
            <p> Section Number</p>
            <input type="text" 
            name="sectionNumber"
            placeholder="01" 
            pattern="[0-9]{2}" 
            required onInvalid={
                (e) =>e.target.setCustomValidity("Invalid Format Correct to follow: ##")}/>
            <button type="submit">View Grades</button>
            <p>{waitIndicator}</p>
        </form>
        <table className="classesTable">
            <thead>
                <tr>
                    <th>Grade</th>
                    <th>Student Count</th>
                </tr>
            </thead>
            <tbody>
                {gradeData.map((grade) => (
                    <tr key={grade.grade}>
                        <td>{grade.grade}</td>
                        <td>{grade.studentCount}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </main>
);
}

export default GradeDistribution;
