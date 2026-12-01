import "../App.css";
import HomeLink from "../Homelink";
import { useState } from 'react';
function CourseSections() {
    const [waitIndicator, setWaitIndicator] = useState(null);
    const [sectionData, setSectionData] = useState([]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        setSectionData([]);
        setWaitIndicator("Searching for course sections...");

        const response = await fetch(`${import.meta.env.BASE_URL}api/coursesections.php`, {
            method: "POST",
            body: formData,
        });
        const rows = await response.json();
        setSectionData(rows);
        setWaitIndicator(rows.length ? null : "No sections found for this course.");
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
