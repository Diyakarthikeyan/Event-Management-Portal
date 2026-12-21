
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// Test API
app.get('/', (req, res) => {
    res.send('Event Management Portal Backend is Running!');
});

// Get all events
app.get('/events', (req, res) => {
    const sql = 'SELECT * FROM events ORDER BY event_date ASC';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
});

// Create new event
app.post('/events', (req, res) => {
    const { event_name, event_date, location, description } = req.body;

    if (!event_name || !event_date || !location || !description) {
        return res.status(400).json({ message: 'All fields are required!' });
    }

    const sql = `INSERT INTO events
        (event_name, event_date, location, description)
        VALUES (?, ?, ?, ?)`;

    db.query(sql, [event_name, event_date, location, description], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: 'Event created successfully!',
            id: result.insertId
        });
    });
});

// Register for an event
app.post('/register', (req, res) => {
    const { event_id, participant_name, email } = req.body;

    if (!event_id || !participant_name || !email) {
        return res.status(400).json({ message: 'All fields are required!' });
    }

    const sql = `INSERT INTO registrations
        (event_id, participant_name, email)
        VALUES (?, ?, ?)`;

    db.query(sql, [event_id, participant_name, email], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: 'Registration successful!',
            id: result.insertId
        });
    });
});

// Get registrations
app.get('/registrations', (req, res) => {
    const sql = `
        SELECT registrations.id, events.event_name,
        registrations.participant_name, registrations.email
        FROM registrations
        JOIN events ON registrations.event_id = events.id
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
