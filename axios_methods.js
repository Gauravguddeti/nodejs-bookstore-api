const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Task 10: Get all books using async callback function
async function getAllBooks() {
  try {
    const response = await axios.get(`${BASE_URL}/`);
    console.log("All Books (Async/Await):");
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error('Error fetching all books:', error.message);
    throw error;
  }
}

// Task 11: Search by ISBN using Promises
function getBookByISBN(isbn) {
  return axios.get(`${BASE_URL}/isbn/${isbn}`)
    .then(response => {
      console.log(`Book with ISBN ${isbn} (Promise):`);
      console.log(JSON.stringify(response.data, null, 2));
      return response.data;
    })
    .catch(error => {
      console.error(`Error fetching book with ISBN ${isbn}:`, error.message);
      throw error;
    });
}

// Task 12: Search by Author using async/await
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${BASE_URL}/author/${author}`);
    console.log(`Books by ${author} (Async/Await):`);
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error(`Error fetching books by ${author}:`, error.message);
    throw error;
  }
}

// Task 13: Search by Title using async/await
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`${BASE_URL}/title/${title}`);
    console.log(`Books with title containing "${title}" (Async/Await):`);
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error(`Error fetching books with title "${title}":`, error.message);
    throw error;
  }
}

// Example usage - uncomment to test when server is running
async function testAllMethods() {
  try {
    console.log("Testing all Node.js methods with Axios...\n");
    
    // Test Task 10: Get all books
    await getAllBooks();
    console.log("\n" + "=".repeat(50) + "\n");
    
    // Test Task 11: Search by ISBN using Promises
    await getBookByISBN("9780385474542");
    console.log("\n" + "=".repeat(50) + "\n");
    
    // Test Task 12: Search by Author
    await getBooksByAuthor("Jane Austen");
    console.log("\n" + "=".repeat(50) + "\n");
    
    // Test Task 13: Search by Title
    await getBooksByTitle("Pride");
    console.log("\n" + "=".repeat(50) + "\n");
    
  } catch (error) {
    console.error('Error in testing:', error.message);
  }
}

module.exports = {
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle,
  testAllMethods
};

// Uncomment the line below to run tests (make sure server is running first)
// testAllMethods();
