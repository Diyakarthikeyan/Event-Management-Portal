# Event Management Portal

A full-stack web application that allows users to create events, explore upcoming events, and register as participants.

## Features

- Create new events
- View upcoming events
- Register for events
- Collect participant names and email addresses
- View registered participants
- Store event and registration details in MySQL
- Responsive user interface

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- MySQL2
- CORS
- dotenv

## Project Structure

```text
Event-Management-Portal/
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── .gitignore
```

## Database Setup

Create a MySQL database named `event_management`.

The application uses two tables:
- `events`
- `registrations`

## Installation and Setup

1. Clone this repository:

```bash
git clone https://github.com/Diyakarthikeyan/Event-Management-Portal.git
```

2. Navigate to the backend folder:

```bash
cd Event-Management-Portal/backend
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file inside the backend folder:

```env
DB_PASSWORD=your_mysql_password
```

5. Create the database and tables using the SQL setup.

6. Start the backend server:

```bash
node server.js
```

7. Open `frontend/index.html` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server |
| GET | `/events` | View events |
| POST | `/events` | Create event |
| POST | `/register` | Register participant |
| GET | `/registrations` | View registrations |

## Author

Diyakarthikeyan
