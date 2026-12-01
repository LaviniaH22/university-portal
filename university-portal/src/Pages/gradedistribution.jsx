import "../App.css";
import HomeLink from "../Homelink";
import { useState } from 'react';
import { fetchSearchResults } from '../searchResults.js';
function GradeDistribution() {
    const [waitIndicator, setWaitIndicator] = useState(null);
    const [gradeData, setGradeData] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSearching) return;
        const formData = new FormData(e.currentTarget);
        setGradeData([]);
        setErrorMessage('');
        setIsSearching(true);
        setWaitIndicator("Searching for grade distribution...");

        const { rows, error } = await fetchSearchResults(
            `${import.meta.env.BASE_URL}api/gradedistribution.php`, formData,
        );
        setGradeData(rows);
        setErrorMessage(error);
        setWaitIndicator(!error && rows.length === 0 ? "No grades found for this section." : null);
        setIsSearching(false);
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
                    "Invalid Format Correct to follow: AAAA ###a")}
            onInput={(e) => e.target.setCustomValidity("")}/>
            <p> Section Number</p>
            <input type="text" 
            name="sectionNumber"
            placeholder="01" 
            pattern="[0-9]{2}" 
            required onInvalid={
                (e) =>e.target.setCustomValidity("Invalid Format Correct to follow: ##")}
            onInput={(e) => e.target.setCustomValidity("")}/>
            <button type="submit" disabled={isSearching}>View Grades</button>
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
                {errorMessage && (
                    <tr>
                        <td colSpan={2}><span role="alert">{errorMessage}</span></td>
                    </tr>
                )}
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
