// SQL.js lets the browser run SQLite queries.
import initSqlJs from 'sql.js';
// Vite includes the matching browser .wasm file in the website build.
import wasmUrl from 'sql.js/dist/sql-wasm-browser.wasm?url';

// A promise represents loading that may not be finished yet.
let databasePromise;
//loadDatabase was devloped using A.I because I have to work within sqlite.js and the Vite framework. 
// It is used to load the database file into memory and return a database object that can 
// be used to execute SQL queries.
async function loadDatabase() {
  // Use Vite's site path to find files from the public folder.
  const baseUrl = import.meta.env.BASE_URL;
  // Download the database file. await waits for the response.
  const response = await fetch(`${baseUrl}university.db`);

  // Stop if the download failed.
  if (!response.ok) {
    throw new Error(`Unable to load university.db (HTTP ${response.status}).`);
  }

  // Read the file as bytes, the format SQL.js needs.
  const bytes = new Uint8Array(await response.arrayBuffer());

  // Start SQLite and tell it where to find its .wasm file.
  const SQL = await initSqlJs({
    locateFile: () => wasmUrl,
  });
  // Open the downloaded database in the browser's memory.
  const database = new SQL.Database(bytes);

  // Allow queries to read data without changing it.
  database.run('PRAGMA query_only = ON');
  return database;
}

export function getDatabase() {
  // Start loading once. Later searches reuse the same promise.
  if (!databasePromise) {
    databasePromise = loadDatabase();
  }

  return databasePromise;
}

// parameters supplies the values for the SQL query's ? placeholders.
export async function executeQuery(sql, parameters = []) {
  // Wait until the database is ready.
  const database = await getDatabase();
  const rows = [];
  // Add each result row to the array, then return the array.
  database.each(sql, parameters, (row) => rows.push(row));
  return rows;
}
