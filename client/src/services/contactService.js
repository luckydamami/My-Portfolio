const API_BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

export const sendContactMessage = async (formData) => {
  // Check API configuration
  if (!API_BASE_URL) {
    throw new Error("Backend API URL is not configured.");
  }

  // Send POST request
  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  // Read API response
  let result = {};

  try {
    result = await response.json();
  } catch {
    result = {};
  }

  // Handle unsuccessful response
  if (!response.ok || !result.success) {
    const error = new Error(result.message || "Unable to send your message.");

    error.status = response.status;
    error.details = result.errors || {};

    throw error;
  }

  return result;
};
