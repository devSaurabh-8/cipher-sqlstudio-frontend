const ResultTable = ({ rows }) => {
  if (!rows || rows.length === 0) {
    return <p>No results</p>;
  }

  const headers = Object.keys(rows[0]);

  return (
    <div className="result-table">
      <table>
        <thead>
          <tr>
            {headers.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx}>
              {headers.map((col) => (
                <td key={col}>{row[col]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ResultTable;