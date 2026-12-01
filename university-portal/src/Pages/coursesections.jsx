import "../App.css";
import HomeLink from "../Homelink";
import { useState } from 'react';
import { fetchSearchResults } from '../searchResults.js';
function CourseSections() {
    const [waitIndicator, setWaitIndicator] = useState(null);
    const [sectionData, setSectionData] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSearching) return;
        const formData = new FormData(e.currentTarget);
        setSectionData([]);
        setErrorMessage('');
        setIsSearching(true);
        setWaitIndicator("Searching for course sections...");

        const { rows, error } = await fetchSearchResults(
            `${import.meta.env.BASE_URL}api/coursesections.php`, formData,
        );
        setSectionData(rows);
        setErrorMessage(error);
        setWaitIndicator(!error && rows.length === 0 ? "No sections found for this course." : null);
        setIsSearching(false);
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
            <button type="submit" disabled={isSearching}>Search Sections</button>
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
                {errorMessage && (
                    <tr>
                        <td colSpan={5}><span role="alert">{errorMessage}</span></td>
                    </tr>
                )}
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
