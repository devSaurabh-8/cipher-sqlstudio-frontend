export default function SQLEditor({ query, setQuery }) {
  return (
    <textarea
      className="sql-editor"
      placeholder="Write SQL query here (SELECT only)"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}