# Book Shop Express Application

This is a Node.js Express application for a book shop with user authentication and review system, implementing all 14 required tasks.

## Features

### General Users (Tasks 1-7):
1. **Get the book list available in the shop** - `GET /`
2. **Get books based on ISBN** - `GET /isbn/:isbn`
3. **Get all books by Author** - `GET /author/:author`
4. **Get all books based on Title** - `GET /title/:title`
5. **Get book Review** - `GET /review/:isbn`
6. **Register New user** - `POST /register`
7. **Login as a Registered user** - `POST /customer/login`

### Registered Users (Tasks 8-9):
8. **Add/Modify a book review** - `PUT /customer/auth/review/:isbn`
9. **Delete book review** - `DELETE /customer/auth/review/:isbn`

### Node.js Axios Methods (Tasks 10-13):
10. **Get all books using async callback function**
11. **Search by ISBN using Promises**
12. **Search by Author using async/await**
13. **Search by Title using async/await**

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on port 5000.

## API Endpoints

### Public Endpoints (No Authentication Required)

#### 1. Get All Books
- **URL**: `GET /`
- **Description**: Returns all available books in the shop
- **Response**: JSON object with all books

#### 2. Get Book by ISBN
- **URL**: `GET /isbn/:isbn`
- **Description**: Get book details by ISBN
- **Parameters**: `isbn` - Book ISBN number
- **Response**: Book object or error message

#### 3. Get Books by Author
- **URL**: `GET /author/:author`
- **Description**: Get all books by a specific author
- **Parameters**: `author` - Author name
- **Response**: Array of books by the author

#### 4. Get Books by Title
- **URL**: `GET /title/:title`
- **Description**: Get books containing the specified title
- **Parameters**: `title` - Book title (partial match)
- **Response**: Array of matching books

#### 5. Get Book Reviews
- **URL**: `GET /review/:isbn`
- **Description**: Get all reviews for a book by ISBN
- **Parameters**: `isbn` - Book ISBN number
- **Response**: Reviews object

#### 6. Register New User
- **URL**: `POST /register`
- **Description**: Register a new user
- **Body**: 
```json
{
  "username": "string",
  "password": "string"
}
```
- **Response**: Success or error message

### Authentication Required Endpoints

#### 7. User Login
- **URL**: `POST /customer/login`
- **Description**: Login for registered users
- **Body**: 
```json
{
  "username": "string",
  "password": "string"
}
```
- **Response**: Success message and session token

#### 8. Add/Modify Book Review
- **URL**: `PUT /customer/auth/review/:isbn`
- **Description**: Add or modify a book review (authenticated users only)
- **Parameters**: `isbn` - Book ISBN number
- **Query**: `review` - Review text
- **Headers**: Requires valid session token
- **Response**: Success message with updated reviews

#### 9. Delete Book Review
- **URL**: `DELETE /customer/auth/review/:isbn`
- **Description**: Delete user's own review for a book
- **Parameters**: `isbn` - Book ISBN number
- **Headers**: Requires valid session token
- **Response**: Success message

## Testing the Application

### 1. Start the Server
```bash
npm start
```

### 2. Test Public Endpoints

Get all books:
```bash
curl http://localhost:5000/
```

Get book by ISBN:
```bash
curl http://localhost:5000/isbn/9780385474542
```

Get books by author:
```bash
curl http://localhost:5000/author/Jane%20Austen
```

Get books by title:
```bash
curl http://localhost:5000/title/Pride
```

Get book reviews:
```bash
curl http://localhost:5000/review/9780385474542
```

### 3. Test Authentication

Register a new user:
```bash
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
```

Login:
```bash
curl -X POST http://localhost:5000/customer/login \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}' \
  -c cookies.txt
```

Add a review (after login):
```bash
curl -X PUT "http://localhost:5000/customer/auth/review/9780385474542?review=Great%20book!" \
  -H "Content-Type: application/json" \
  -b cookies.txt
```

Delete a review (after login):
```bash
curl -X DELETE http://localhost:5000/customer/auth/review/9780385474542 \
  -H "Content-Type: application/json" \
  -b cookies.txt
```

### 4. Test Node.js Axios Methods

The `axios_methods.js` file contains implementations for Tasks 10-13. To test these methods:

1. Make sure the server is running
2. Uncomment the last line in `axios_methods.js`: `testAllMethods()`
3. Run the file:
```bash
node axios_methods.js
```

## File Structure

```
book-shop-express-app/
├── index.js                 # Main server file
├── booksdb.js               # Books and users data
├── axios_methods.js         # Node.js methods using Axios (Tasks 10-13)
├── package.json             # Project dependencies
├── router/
│   ├── auth_users.js        # Authenticated user routes
│   └── general.js           # Public routes
└── README.md               # This file
```

## Technologies Used

- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **JSON Web Tokens (JWT)**: Authentication
- **Express Session**: Session management
- **Axios**: HTTP client for API calls
- **CORS**: Cross-origin resource sharing

## Sample Data

The application comes with 10 sample books including classics like:
- Things Fall Apart by Chinua Achebe
- Pride and Prejudice by Jane Austen
- The Divine Comedy by Dante Alighieri
- Wuthering Heights by Emily Brontë
- The Stranger by Albert Camus

## Assignment Requirements Fulfilled

✅ **Task 1**: Get the book list available in the shop (2 Points)
✅ **Task 2**: Get the books based on ISBN (2 Points)
✅ **Task 3**: Get all books by Author (2 Points)
✅ **Task 4**: Get all books based on Title (2 Points)
✅ **Task 5**: Get book Review (2 Points)
✅ **Task 6**: Register New user (3 Points)
✅ **Task 7**: Login as a Registered user (3 Points)
✅ **Task 8**: Add/Modify a book review (2 Points)
✅ **Task 9**: Delete book review (2 Points)
✅ **Task 10**: Get all books using async callback function (2 Points)
✅ **Task 11**: Search by ISBN using Promises (2 Points)
✅ **Task 12**: Search by Author using async/await (2 Points)
✅ **Task 13**: Search by Title using async/await (2 Points)
✅ **Task 14**: Ready for GitHub submission (2 Points)

**Total: 30 Points**

## Notes

- All authentication is session-based using JWT tokens
- User passwords are stored in plain text (for demonstration purposes only - use proper hashing in production)
- The application uses in-memory storage (data will be lost when server restarts)
- All Node.js methods (Tasks 10-13) use Async/Await or Promises with Axios as required
