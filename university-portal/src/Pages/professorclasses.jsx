import { useState } from 'react'
import {useEffect} from 'react'
import "../App.css";
import HomeLink from "../Homelink";
import { getCourseSections } from '../javascriptfiles/queries.js';
function ProfessorClasses() {
    const [waitIndicator, setWaitIndicator] = useState(null);
    let passedvalue;
    const [classData, setClassData] = useState([]);
    const handleSubmit = (e) => {
        // Get the value of the professor's SSN input field
        const storedSSN = e.target.elements.pssn.value;
        // Prevent the default form submission behavior
        e.preventDefault();
        //update the wait indicator to show that the search is in progress
        setWaitIndicator("Searching for professor's classes...");
        //created formmated to pass to the backend
        handleCallnResponse(storedSSN);
    }
    const handleCallnResponse=(query)=>{
        //Call the getCourseSections function with the professor's SSN
        getCourseSections(query)
            .then((data) => {
                // Update the class data state with the returned data
                setClassData(data);
                // Update the wait indicator
                setWaitIndicator(null);
            })
            .catch((error) => {
                console.error("Error fetching professor's classes:", error);
                // Update the wait indicator
                setWaitIndicator("Error fetching professor's classes.");
            });
    }
  return (
    <main>
        <HomeLink />
        <h1 id="page-title">Find Professors' Classes</h1>
        <form className="searchBar" onSubmit={handleSubmit}>
            <p> Professor's SSN</p>
            <input type="text" 
            placeholder="XXX-XX-XXXX" 
            name="pssn" 
            pattern="[0-9]{3}-[0-9]{2}-[0-9]{4}" 
            required 
            onInvalid={(e) =>
            e.target.setCustomValidity(
                "Invalid Format Correct to follow: ###-##-####")}
            onInput={(e) => e.target.setCustomValidity("")}/>
            <button type="submit">Search Classes</button>
            <p>{waitIndicator}</p>
        </form>
        <table className="classesTable">
            <thead>
                <tr>
                    <th>Course Title</th>
                    <th>Room</th>
                    <th>Days</th>
                    <th>Times</th>
                </tr>
            </thead>
            <tbody>
            {classData.map((course) => (
                <tr key={course.id}>
                <td>{course.courseTitle}</td>
                <td>{course.room}</td>
                <td>{course.days}</td>
                <td>{course.times}</td>
                </tr>
            ))}
            </tbody>
        </table>
    </main>
);
}

export default ProfessorClasses;
