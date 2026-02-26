export default function SampleData() {
  return (
    <section className="sample-data">
      <h3>Sample Table</h3>
      <pre>
students(
  id SERIAL,
  name VARCHAR,
  age INT,
  course VARCHAR
)
      </pre>
    </section>
  );
}