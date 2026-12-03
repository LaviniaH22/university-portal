import "../App.css";
import HomeLink from "../Homelink";
import { useState } from 'react';
import { getCourseSections } from '../javascriptfiles/queries.js';
function CourseSections() {
    const [waitIndicator, setWaitIndicator] = useState(null);
    const [sectionData, setSectionData] = useState([]);
    const handleSubmit = (e) => {
        // Get the value of the course number input field
        const storedCourseNumber = e.target.elements.courseNumber.value;
        // Prevent the default form submission behavior
        e.preventDefault();
       //update the wait indicator to show that the search is in progress
        setWaitIndicator("Searching for course sections...");
        //pass the value to the backend
        handleCallnResponse(storedCourseNumber);
    };
    const handleCallnResponse = (query) => {
        // Call the getCourseSections function with the course number
        getCourseSections(query)
            .then((data) => {
                // Update the section data state with the returned data
                setSectionData(data);
                // Update the wait indicator
                setWaitIndicator(null);
            })
            .catch((error) => {
                console.error("Error fetching course sections:", error);
                // Update the wait indicator
                setWaitIndicator("Error fetching course sections.");
            });
    };
  return (
    <main>
        <HomeLink />
        <h1 id="page-title">Find Course Sections</h1>
        <form className="searchBar" onSubmit={handleSubmit}>
            <p> Course Number</p>
            <input type="text" 
            placeholder="CPSC 332" 
            name="courseNumber" 
            pattern="[A-Za-z]{3,4} [0-9]{3}[A-Za-z]?" 
            required 
            onInvalid={(e) =>
            e.target.setCustomValidity(
                "Invalid Format Correct to follow: AAAA ###a")}
            onInput={(event) => event.currentTarget.setCustomValidity("")}/>
            <button type="submit">Search Sections</button>
            <p>{waitIndicator}</p>
        </form>
        <table className="classesTable">
            <thead>
                <tr>
                    <th>Section</th>
                    <th>Room</th>
                    <th>Days</th>
                    <th>Times</th>
                    <th>Enrolled</th>
                </tr>
            </thead>
            <tbody>
                {sectionData.map((section) => (
                    <tr key={section.section}>
                        <td>{section.section}</td>
                        <td>{section.room}</td>
                        <td>{section.days}</td>
                        <td>{section.times}</td>
                        <td>{section.enrolled}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </main>
);
}

export default CourseSections;
