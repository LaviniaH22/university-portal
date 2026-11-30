import initSqlJs from 'sql.js';

let databasePromise;

async function loadDatabase() {
  const baseUrl = import.meta.env.BASE_URL;
  const response = await fetch(`${baseUrl}university.db`);

  if (!response.ok) {
    throw new Error(`Unable to load university.db (HTTP ${response.status}).`);
  }

  const bytes = new Uint8Array(await response.arrayBuffer());

  if (bytes.length === 0) {
    throw new Error('university.db is empty. Add the SQLite database to the public folder.');
  }

  if (new TextDecoder().decode(bytes.subarray(0, 16)) !== 'SQLite format 3\0') {
    throw new Error('university.db is not a valid SQLite database file.');
  }

  const SQL = await initSqlJs({
    locateFile: (fileName) => `${baseUrl}${fileName}`,
  });
  const database = new SQL.Database(bytes);

  database.run('PRAGMA query_only = ON');
  return database;
}

export function getDatabase() {
  if (!databasePromise) {
    databasePromise = loadDatabase();
  }

  return databasePromise;
}

export async function executeQuery(sql, parameters = []) {
  const database = await getDatabase();
  const rows = [];
  database.each(sql, parameters, (row) => rows.push(row));
  return rows;
}
