<?php

header('Content-Type: application/json');

$ssn = $_POST['pssn'] ?? '';

$results = [];

// Put your SQL results in $results; the line below converts them to JSON.
echo json_encode($results);
