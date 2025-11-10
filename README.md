# Project Description

a complete Express.js server with MongoDB database integration, proper file structure, custom middlewares, error handling, and full CRUD operations for a movies store with related genres.

## Features

- Full CRUD (Create, Read, Update, Delete) operations for both movies and genres, allowing complete control over data.

- Genre–Movie Relationship
  Movies are linked to genres, and all movie endpoints return populated genre details for easier integration and readability.

- Flexible Filtering & Retrieval
  Retrieve all movies or filter them by specific genres using /api/movies/genre/:genreId.

- RESTful API Design
  Built following REST principles with predictable, resource-based endpoints and standard HTTP methods.

- Data Validation & Error Handling
  Includes input validation and structured error responses for bad requests

## Setup & Installation Instructions

1. Clone the Repository
   First, clone the project from GitHub:

2. Install Dependencies
   Make sure you have Node.js (v16+) and npm installed.
   Then, install all required dependencies:
   npm install

3. Configure Environment Variables

Create a .env file in the root directory and add the following variables:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/movies_store

5. Start the Server
   Run the following command to start the API:

npm start

Once running, the server will be available at:

http://localhost:5000

6.  Test the API
    Use Postman to test endpoints, or run the included collection:
    [visit] (https://documenter.getpostman.com/view/49214327/2sB3WtryDf#e12cebea-9d5a-4417-9075-34a1a956f278)

Select Movie_Genre_API_Test_Collection.json

Configure the environment variables (base URL, etc.)

## API Endpoints Specification

### GENRE ENDPOINTS

#### Get All Genres

**Endpoint:**

```
GET /api/genres
```

**description:** return all genres in data base
**Response:**

```json
{
  "success": true,
  "data": {
    "name": "action",
    "description": "Movies full of fights, chases, explosions, and fast-paced adventure.",
    "_id": "6910646a392750f5dd0eefab",
    "createdAt": "2025-11-09T09:52:42.408Z",
    "updatedAt": "2025-11-09T09:52:42.408Z",
    "__v": 0
  }
}
```

**status code:**

```
200 => ok
500=> internal error
```

---

#### Get Genre by ID

**Endpoint:**

```
GET /api/genres/:id
```

**description:**return genre by id
**response**

```json
{
  "success": true,
  "data": {
    "name": "action",
    "description": "Movies full of fights, chases, explosions, and fast-paced adventure.",
    "_id": "6910646a392750f5dd0eefab",
    "createdAt": "2025-11-09T09:52:42.408Z",
    "updatedAt": "2025-11-09T09:52:42.408Z",
    "__v": 0
  }
}
```

**status code:**

```
200 => ok
404 => id not fond
500=> internal error
```

---

#### Create New Genre

**Endpoint:**

```
POST /api/genres
```

**Body (JSON):**

```json
{
  "name": "action",
  "description": "Movies full of fights, chases, explosions, and fast-paced adventure."
}
```

**response:**

```json
{
  "success": true,
  "data": {
    "name": "action",
    "description": "Movies full of fights, chases, explosions, and fast-paced adventure.",
    "_id": "6910646a392750f5dd0eefab",
    "createdAt": "2025-11-09T09:52:42.408Z",
    "updatedAt": "2025-11-09T09:52:42.408Z",
    "__v": 0
  }
}
```

**status code:**

```
201 => ok
400=> bad request
500=> internal error
```

---

#### Update Genre

**Endpoint:**

```
PUT /api/genres/:id
```

**Body (JSON):**

```json
{
  "name": "drama",
  "description": "Movies full of fights, chases, explosions, and fast-paced adventure."
}
```

**response:**

```json
{
  "success": true,
  "data": {
    "_id": "690ce446c6d2ed0e0abbcbca",
    "name": "drama",
    "description": "Movies full of fights, chases, explosions, and fast-paced adventure.",
    "createdAt": "2025-11-06T18:09:10.393Z",
    "updatedAt": "2025-11-09T10:11:46.510Z",
    "__v": 0
  }
}
```

**status code:**

```
200 => ok
404 =>not found id
400 => bad request
500=> internal error
```

---

#### Delete Genre

**Endpoint:**

```
DELETE /api/genres/:id
```

**response:**

```json
{
  "success": true,
  "message": {
    "_id": "690ce446c6d2ed0e0abbcbca",
    "name": "drama",
    "description": "Movies full of fights, chases, explosions, and fast-paced adventure.",
    "createdAt": "2025-11-06T18:09:10.393Z",
    "updatedAt": "2025-11-09T10:11:46.510Z",
    "__v": 0
  }
}
```

**status code:**

```
200 => ok
404 =>not found id
500=> internal error
```

---

### MOVIE ENDPOINTS

#### Get All Movies

**Endpoint:**

```
GET /api/movies
```

**description:** return all movies with its genres
**response:**

```json
[
  {
    "success": true,
    "data": [
      {
        "_id": "690c5f3d14b32e24ce45cbf8",
        "title": "fast and speed",
        "director": "roy",
        "genre": [],
        "releaseYear": 1998,
        "rating": 8,
        "duration": 65,
        "description": "action movie",
        "price": 900,
        "inStock": true,
        "createdAt": "2025-11-06T08:41:33.437Z",
        "updatedAt": "2025-11-06T08:41:33.437Z",
        "__v": 0
      }
    ]
  }
]
```

**status code:**

```
200 => ok
500=> internal error
```

---

#### Get Movie by ID

**Endpoint:**

```
GET /api/movies/:id
```

**description:** return movie by id
**response:**

```json
{
  "success": true,
  "data": {
    "_id": "690c5f3d14b32e24ce45cbf8",
    "title": "fast and speed",
    "director": "roy",
    "genre": [],
    "releaseYear": 1998,
    "rating": 8,
    "duration": 65,
    "description": "action movie",
    "price": 900,
    "inStock": true,
    "createdAt": "2025-11-06T08:41:33.437Z",
    "updatedAt": "2025-11-06T08:41:33.437Z",
    "__v": 0
  }
}
```

**status code:**

```
200 => ok
404 => not found id
500=> internal error
```

#### Create New Movie

**Endpoint:**

```
POST /api/movies
```

**Body (JSON):**

```json
{
  "title": "inception",
  "director": "nolan",
  "genre": "690d0f7264379ad9935e31a2",
  "releaseYear": "2000",
  "rating": "8",
  "duration": "65",
  "description": "drama movie",
  "price": "900",
  "inStock": "true"
}
```

**response**

```json
{
  "success": true,
  "data": {
    "title": "inception",
    "director": "nolan",
    "genre": "690d0f7264379ad9935e31a2",
    "releaseYear": "2000",
    "rating": "8",
    "duration": "65",
    "description": "drama movie",
    "price": "900",
    "inStock": "true"
  }
}
```

**status code:**

```
201 => ok
400=> bad request
500=> internal error
```

---

#### Update Movie

**Endpoint:**

```
PUT /api/movies/:id
```

**Body (JSON):**

```json
{
  "title": "the matrix",
  "director": "The Wachowskis",
  "genre": "690ce446c6d2ed0e0abbcbca",
  "releaseYear": "1990",
  "rating": "8",
  "duration": "60",
  "description": "Movies full of fights, chases, explosions, and fast-paced adventure",
  "price": "700",
  "inStock": "true"
}
```

**response**

```json
{
  "success": true,
  "data": {
    "_id": "690c5f3d14b32e24ce45cbf8",
    "title": "harry poter",
    "director": "Chris Columbus",
    "genre": [
      {
        "_id": "690ce446c6d2ed0e0abbcbca",
        "name": "drama",
        "description": "Movies full of fights, chases, explosions, and fast-paced adventure.",
        "createdAt": "2025-11-06T18:09:10.393Z",
        "updatedAt": "2025-11-09T10:11:46.510Z",
        "__v": 0
      }
    ],
    "releaseYear": 1990,
    "rating": 8,
    "duration": 60,
    "description": "",
    "price": 700,
    "inStock": true,
    "createdAt": "2025-11-06T08:41:33.437Z",
    "updatedAt": "2025-11-09T11:36:52.276Z",
    "__v": 0
  }
}
```

**status code:**

```
200 => ok
404 => not found id
400 => bad request
500 => internal error
```

---

#### Delete Movie

**Endpoint:**

```
DELETE /api/movies/:id
```

**response**

```json
{
  "success": true,
  "data": {
    "_id": "690c5f3d14b32e24ce45cbf8",
    "title": "harry poter",
    "director": "Chris Columbus",
    "genre": [
      {
        "_id": "690ce446c6d2ed0e0abbcbca",
        "name": "drama",
        "description": "Movies full of fights, chases, explosions, and fast-paced adventure.",
        "createdAt": "2025-11-06T18:09:10.393Z",
        "updatedAt": "2025-11-09T10:11:46.510Z",
        "__v": 0
      }
    ],
    "releaseYear": 1990,
    "rating": 8,
    "duration": 60,
    "description": "",
    "price": 700,
    "inStock": true,
    "createdAt": "2025-11-06T08:41:33.437Z",
    "updatedAt": "2025-11-09T11:36:52.276Z",
    "__v": 0
  }
}
```

**status code:**

```
200 => ok
404 => not found id
500 => internal error
```

---

#### Get Movies by Genre

**Endpoint:**

```
GET /api/movies/genre/:genreId
```

**description:** return movie by genre

**response**

```json
{
  "success": true,
  "data": [
    {
      "_id": "690cdc1b23fcdb17e9314c8c",
      "title": "inception",
      "director": "nolan",
      "genre": [
        {
          "_id": "690ce446c6d2ed0e0abbcbca",
          "name": "drama",
          "description": "Movies full of fights, chases, explosions, and fast-paced adventure.",
          "createdAt": "2025-11-06T18:09:10.393Z",
          "updatedAt": "2025-11-09T10:11:46.510Z",
          "__v": 0
        }
      ],
      "releaseYear": 1990,
      "rating": 8,
      "duration": 60,
      "description": "",
      "price": 700,
      "inStock": true,
      "createdAt": "2025-11-06T17:34:19.994Z",
      "updatedAt": "2025-11-06T21:07:39.470Z",
      "__v": 0
    }
  ]
}
```

**status code:**

```
200 => ok
404 => not found genre id
500 => internal error
```

---

✅ You’re ready!
Your API should now be live and connected to MongoDB, ready for testing with the provided Postman collection.
