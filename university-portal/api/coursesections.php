<?php

header('Content-Type: application/json');

$courseNumber = $_POST['courseNumber'] ?? '';

$results = [];

// Put your SQL results in $results; the line below converts them to JSON.
echo json_encode($results);
