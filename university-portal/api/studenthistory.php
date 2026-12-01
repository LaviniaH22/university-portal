<?php

header('Content-Type: application/json');

$cwid = trim($_POST['campusWideID'] ?? '');

// Fill in your MySQL connection details.
$host = 'mariadb';
$databaseName = 'cs332g15';
$username = 'cs332g15';
$password = 'BG1kZwt4';

$database = new PDO(
    "mysql:host=$host;dbname=$databaseName;charset=utf8mb4",
    $username,
    $password,
    [PDO::ATTR_EMULATE_PREPARES => false]
);

$query = $database->prepare(
    "SELECT
        e.course_number,
        e.section_number,
        c.course_title AS courseTitle,
        e.grade
     FROM Enrollments AS e
     JOIN Courses AS c ON c.course_number = e.course_number
     WHERE e.cwid = ?
     ORDER BY e.course_number, e.section_number"
);

$query->execute([$cwid]);
$results = $query->fetchAll(PDO::FETCH_ASSOC);

// Put your SQL results in $results; the line below converts them to JSON.
echo json_encode($results);
