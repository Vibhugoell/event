const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const filePath = path.join(__dirname, '../Data/registration.json');

router.post('/', (req, res) => {
    let registrations = [];
    if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf-8');
        registrations = JSON.parse(data || "[]");
    }

    const newReg = {
        id: registrations.length > 0 ? registrations[registrations.length - 1].id + 1 : 1,
        eventId: req.body.eventId,
        name: req.body.name,
        email: req.body.email
    };

    registrations.push(newReg);

    fs.writeFileSync(filePath, JSON.stringify(registrations, null, 2), 'utf-8');

    res.status(201).json(newReg);
});

module.exports = router;
