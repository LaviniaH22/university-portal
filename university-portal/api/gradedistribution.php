<?php

header('Content-Type: application/json');

$courseNumber = $_POST['courseNumber'] ?? '';
$sectionNumber = $_POST['sectionNumber'] ?? '';

$results = [];

// Put your SQL results in $results; the line below converts them to JSON.
echo json_encode($results);
