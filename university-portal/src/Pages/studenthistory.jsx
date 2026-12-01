import "../App.css";
import HomeLink from "../Homelink";
import { useState } from 'react';
import { fetchSearchResults } from '../searchResults.js';
function StudentHistory() {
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
        setWaitIndicator("Searching for student course history...");

        const { rows, error } = await fetchSearchResults(
            `${import.meta.env.BASE_URL}api/studenthistory.php`, formData,
        );
        setClassData(rows);
        setErrorMessage(error);
        setWaitIndicator(!error && rows.length === 0 ? "No course history found for this student." : null);
        setIsSearching(false);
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
            <button type="submit" disabled={isSearching}>View Course History</button>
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
                {errorMessage && (
                    <tr>
                        <td colSpan={2}><span role="alert">{errorMessage}</span></td>
                    </tr>
                )}
                {classData.map((course) => (
                    <tr key={`${course.course_number}:${course.section_number}`}>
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
