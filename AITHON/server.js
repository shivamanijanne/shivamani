const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Load information data
let infoData;
try {
    infoData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'information.json'), 'utf8'));
} catch (err) {
    console.error('Error loading information data:', err);
    infoData = {};
}

// Simple chatbot logic
function processQuery(query) {
    query = query.toLowerCase();
    if (query.includes('schedule') || query.includes('academic')) {
        return infoData.academicSchedules || 'Academic schedules: Classes from 8 AM to 5 PM, Monday to Friday.';
    } else if (query.includes('facility') || query.includes('timing')) {
        return infoData.facilityTimings || 'Facility timings: Library 8 AM - 10 PM, Gym 6 AM - 10 PM.';
    } else if (query.includes('event') || query.includes('campus event')) {
        return infoData.campusEvents || 'Upcoming events: Career Fair on Oct 15, Homecoming on Nov 5.';
    } else if (query.includes('dining') || query.includes('food')) {
        return infoData.diningServices || 'Dining services: Cafeteria open 7 AM - 9 PM, Vending machines available 24/7.';
    } else if (query.includes('library') || query.includes('book')) {
        return infoData.libraryResources || 'Library resources: Over 100,000 books, online databases, study rooms.';
    } else if (query.includes('admin') || query.includes('procedure')) {
        return infoData.administrativeProcedures || 'Administrative procedures: Registration open, fee payment due by end of month.';
    } else {
        return 'I\'m sorry, I didn\'t understand that. Please ask about schedules, facilities, events, dining, library, or admin procedures.';
    }
}

// API endpoint for chatbot
app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    const response = processQuery(message);
    res.json({ response });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});