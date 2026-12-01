import "../App.css";
import HomeLink from "../Homelink";
import { useState } from 'react';
function StudentHistory() {
    const [waitIndicator, setWaitIndicator] = useState(null);
    const [classData, setClassData] = useState([]); 
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        setClassData([]);
        setWaitIndicator("Searching for student course history...");

        const response = await fetch(`${import.meta.env.BASE_URL}api/studenthistory.php`, {
            method: "POST",
            body: formData,
        });
        const rows = await response.json();
        setClassData(rows);
        setWaitIndicator(rows.length ? null : "No course history found for this student.");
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
