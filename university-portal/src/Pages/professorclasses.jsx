import { useState } from 'react'
import "../App.css";
import HomeLink from "../Homelink";
import { fetchSearchResults } from '../searchResults.js';
function ProfessorClasses() {
    const [waitIndicator, setWaitIndicator] = useState(null);
    const [classData, setClassData] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSearching) return;
        const formData = new FormData(e.currentTarget);
        setClassData([]);
        setErrorMessage('');
        setIsSearching(true);
        setWaitIndicator("Searching for classes...");

        const { rows, error } = await fetchSearchResults(
            `${import.meta.env.BASE_URL}api/professorclasses.php`, formData,
        );
        setClassData(rows);
        setErrorMessage(error);
        setWaitIndicator(!error && rows.length === 0 ? "No classes found for this professor." : null);
        setIsSearching(false);
    };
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
            <button type="submit" disabled={isSearching}>Search Classes</button>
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
            {errorMessage && (
                <tr>
                    <td colSpan={4}><span role="alert">{errorMessage}</span></td>
                </tr>
            )}
            {classData.map((course) => (
                <tr key={`${course.course_number}:${course.section_number}`}>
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
