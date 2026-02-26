const API_BASE = import.meta.env.VITE_API_BASE_URL;

export const executeQuery = async (query) => {
  const res = await fetch(`${API_BASE}/execute-query`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Something went wrong");
  }

  return data;
};