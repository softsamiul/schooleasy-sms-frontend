// const API_BASE = import.meta.env.VITE_API_BASE_URL;

// export const apiRequest = async (url, options = {}) => {
//   const response = await fetch(`${API_BASE}${url}`, {
//     headers: {
//       "Content-Type": "application/json"
//     },
//     ...options
//   });

//   const data = await response.json();

//   if (!response.ok) {
//     throw new Error(data.message || "Request failed");
//   }

//   return data;
// };

export const apiRequest = async (url, options = {}) => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}${url}`,
    {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(options.headers || {})
      }
    }
  );

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Request failed");
  }

  return res.json();
};
