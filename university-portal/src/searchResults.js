function failedSearch(message) {
  return { rows: [], error: message };
}

export function fetchSearchResults(url, formData) {
  return fetch(url, { method: 'POST', body: formData }).then(
    (response) => {
      if (!response.ok) {
        return failedSearch(`Search failed (HTTP ${response.status}). Please try again.`);
      }

      return response.json().then(
        (rows) => {
          if (!Array.isArray(rows) || rows.some((row) => row === null || typeof row !== 'object' || Array.isArray(row))) {
            return failedSearch('The server did not return a valid list of results. Please try again.');
          }

          return { rows, error: '' };
        },
        () => failedSearch('The server returned an empty or invalid response. Please try again.'),
      );
    },
    () => failedSearch('Unable to reach the server. Please try again.'),
  );
}
