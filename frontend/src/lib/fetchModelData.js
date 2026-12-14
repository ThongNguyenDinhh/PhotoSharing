/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
export const BASE_URL = "http://localhost:8081";

async function fetchModel(url, options = {}) {
  const response = await fetch(BASE_URL + url, {
    ...options,
    credentials: "include",
  });

  const text = await response.text();

  let data;

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = text;
  }

  if (!response.ok) {
    throw new Error(
      typeof data === "string" ? data : "Có lỗi xảy ra"
    );
  }

  return data;
}

export default fetchModel;