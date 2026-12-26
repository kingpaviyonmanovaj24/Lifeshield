const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// ======================== MIDDLEWARE ========================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve only the front end, never the project root (it holds customer data)
app.use(express.static(path.join(__dirname, 'Front-end')));

// ======================== DATABASE SETUP ========================
// Using JSON file for storage (can be upgraded to MongoDB)
const enquiriesFile = path.join(__dirname, 'data', 'enquiries.json');
const dbDir = path.join(__dirname, 'data');

// Create data directory if it doesn't exist
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

// Initialize enquiries file if it doesn't exist
if (!fs.existsSync(enquiriesFile)) {
    fs.writeFileSync(enquiriesFile, JSON.stringify({ enquiries: [] }, null, 2));
}

// ======================== UTILITY FUNCTIONS ========================
function readEnquiries() {
    try {
        const data = fs.readFileSync(enquiriesFile, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading enquiries:', error);
        return { enquiries: [] };
    }
}

function writeEnquiries(data) {
    try {
        fs.writeFileSync(enquiriesFile, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error('Error writing enquiries:', error);
        return false;
    }
}

function validateEnquiry(data) {
    const errors = [];

    // Validate required fields
    if (!data.fullName || data.fullName.trim().length < 2) {
        errors.push('Full name must be at least 2 characters');
    }

    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push('Valid email address is required');
    }

    if (!data.mobile || !/^[0-9]{10}$/.test(data.mobile)) {
        errors.push('Mobile number must be 10 digits');
    }

    if (!data.age || data.age < 18 || data.age > 75) {
        errors.push('Age must be between 18 and 75');
    }

    if (!data.occupation || data.occupation.trim().length < 2) {
        errors.push('Occupation is required');
    }

    if (!data.planType || data.planType.trim() === '') {
        errors.push('Insurance plan must be selected');
    }

    if (!data.coverageAmount || data.coverageAmount < 100000) {
        errors.push('Coverage amount must be at least ₹100,000');
    }

    if (!data.familyMembers || data.familyMembers < 1 || data.familyMembers > 10) {
        errors.push('Family members must be between 1 and 10');
    }

    return errors;
}

// ======================== ROUTES ========================

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Lifeshield Insurance API is running' });
});

// Submit enquiry
app.post('/api/enquiries', (req, res) => {
    try {
        const formData = req.body;

        // Validate input
        const validationErrors = validateEnquiry(formData);
        if (validationErrors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validationErrors
            });
        }

        // Create enquiry object
        const enquiry = {
            id: Date.now().toString(),
            fullName: formData.fullName.trim(),
            email: formData.email.trim(),
            mobile: formData.mobile.trim(),
            age: parseInt(formData.age),
            occupation: formData.occupation.trim(),
            planType: formData.planType,
            coverageAmount: parseInt(formData.coverageAmount),
            familyMembers: parseInt(formData.familyMembers),
            comments: formData.comments ? formData.comments.trim() : '',
            status: 'pending',
            submittedAt: new Date().toISOString(),
            respondedAt: null
        };

        // Read existing enquiries
        const data = readEnquiries();

        // Add new enquiry
        data.enquiries.push(enquiry);

        // Write back to file
        if (writeEnquiries(data)) {
            console.log(`New enquiry received from ${enquiry.fullName} (ID: ${enquiry.id})`);

            res.status(201).json({
                success: true,
                message: 'Thank you for contacting Lifeshield Insurance. Our team will contact you soon.',
                enquiryId: enquiry.id
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Error saving enquiry. Please try again.'
            });
        }
    } catch (error) {
        console.error('Error processing enquiry:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while processing your enquiry'
        });
    }
});


// ======================== ERROR HANDLING ========================
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// ======================== START SERVER ========================
app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════╗
    ║   Lifeshield Insurance API Server      ║
    ║   Running on http://localhost:${PORT}    ║
    ╚════════════════════════════════════════╝
    `);
    console.log('Available endpoints:');
    console.log('  GET  /api/health');
    console.log('  POST /api/enquiries');
});

module.exports = app;
