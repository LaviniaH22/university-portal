import "../App.css";
import HomeLink from "../Homelink";
import { useState } from 'react';
import { getCourseSections } from '../javascriptfiles/queries.js';
function StudentHistory() {
    const [waitIndicator, setWaitIndicator] = useState(null);
    const [classData, setClassData] = useState([]); 
    const handleSubmit = (e) => {
        const storedCampusWideID = e.target.elements.campusWideID.value;
        // Prevent the default form submission behavior
        e.preventDefault();
        //update the wait indicator to show that the search is in progress
        setWaitIndicator("Searching for student course history...");
        //Send the value to the backend
        handleCallnResponse(storedCampusWideID);
        //Update Wait indicator to show that the search is done
        setWaitIndicator(null);
    }
    const handleCallnResponse = (query) => {
        // Call the getCourseSections function with the campus-wide ID
        getCourseSections(query)
            .then((data) => {
                // Update the class data state with the returned data
                setClassData(data);
                // Update the wait indicator
                setWaitIndicator(null);
            })
            .catch((error) => {
                console.error("Error fetching student course history:", error);
                // Update the wait indicator
                setWaitIndicator("Error fetching student course history.");
            });
    };
  return (
    <main>
        <HomeLink />
        <h1 id="page-title">Student Course History</h1>
        <form className="searchBar" onSubmit={handleSubmit}>
            <p> Campus-Wide ID</p>
            <input type="text" 
            name="campusWideID"
            placeholder="XXXXXXXXXX" 
            pattern="[0-9]{9}" 
            required 
            onInvalid={(e) =>
            e.target.setCustomValidity(
                "Invalid Format Correct to follow: #########")}
            onInput={(e) => e.target.setCustomValidity("")}/>
            <button type="submit">View Course History</button>
            <p>{waitIndicator}</p>
        </form>
        <table className="classesTable">
            <thead>
                <tr>
                    <th>Course</th>
                    <th>Grade</th>
                </tr>
            </thead>
            <tbody>
                {classData.map((course) => (
                    <tr key={course.id}>
                        <td>{course.courseTitle}</td>
                        <td>{course.grade}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </main>
);
}

export default StudentHistory;
