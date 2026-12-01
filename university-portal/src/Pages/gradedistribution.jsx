import "../App.css";
import HomeLink from "../Homelink";
import { useState } from 'react';
function GradeDistribution() {
    const [waitIndicator, setWaitIndicator] = useState(null);
    const [gradeData, setGradeData] = useState([]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        setGradeData([]);
        setWaitIndicator("Searching for grade distribution...");

        const response = await fetch(`${import.meta.env.BASE_URL}api/gradedistribution.php`, {
            method: "POST",
            body: formData,
        });
        const rows = await response.json();
        setGradeData(rows);
        setWaitIndicator(rows.length ? null : "No grades found for this section.");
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
