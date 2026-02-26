import { useState } from "react";
import QuestionPanel from "../components/QuestionPanel";
import SampleData from "../components/SampleData";
import SQLEditor from "../components/SQLEditor";
import ResultTable from "../components/ResultTable";
import ErrorBox from "../components/ErrorBox";
import { executeQuery } from "../services/api";

export default function AssignmentAttempt() {
  const [query, setQuery] = useState("SELECT * FROM students;");
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const runQuery = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await executeQuery(query);
      setRows(data.rows);
    } catch (err) {
      setError(err.message);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="app-container">
      <QuestionPanel />
      <SampleData />

      <SQLEditor query={query} setQuery={setQuery} />

      <button className="run-btn" onClick={runQuery} disabled={loading}>
        {loading ? "Running..." : "Run Query"}
      </button>

      <ErrorBox error={error} />

      <ResultTable rows={rows} />
    </main>
  );
}