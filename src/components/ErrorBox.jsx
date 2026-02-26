export default function ErrorBox({ error }) {
  if (!error) return null;
  return <p className="error-text">{error}</p>;
}