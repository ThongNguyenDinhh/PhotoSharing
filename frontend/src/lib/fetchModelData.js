/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
/**
async function fetchModel(url) {
  const BASE_URL = "https://6jrdhn-8081.csb.app";

  const response = await fetch(BASE_URL + url);

  if (!response.ok) {
    throw new Error("Lỗi kết nối backend: " + response.status);
  }

  return response.json();
}

export default fetchModel;
*/
async function fetchModel(url) {
  const BASE_URL = "http://localhost:8081";

  const response = await fetch(BASE_URL + url);

  return response.json();
}

export default fetchModel;