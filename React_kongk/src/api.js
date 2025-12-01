const API_URL = "http://185.7.81.47:3001/api/v1/movies";

export async function fetchMovies() {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
}