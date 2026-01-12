require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '.')));

// Email configuration
let transporter;
try {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
} catch (error) {
  console.log('Email not configured. Using demo mode.');
  transporter = null;
}

// Send Email Endpoint
app.post('/send-email', async (req, res) => {
  try {
    // Check if email is configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !transporter) {
      console.log('Email not configured - using demo mode');
      return res.json({
        success: false,
        message: 'Email service not configured. Please set EMAIL_USER and EMAIL_PASS environment variables.'
      });
    }

    const { to, subject, html } = req.body;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: to,
      subject: subject,
      html: html
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email sent successfully to ${to}`);
    res.json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Email error:', error);
    res.json({
      success: false,
      message: 'Email sending failed - using demo mode',
      error: error.message
    });
  }
});

// Send SMS Endpoint (Mock implementation)
app.post('/send-sms', async (req, res) => {
  try {
    const { to, message } = req.body;

    // In a real implementation, you would use a service like Twilio
    // For demo purposes, we'll simulate SMS sending
    console.log(`SMS to ${to}: ${message}`);

    // Simulate API call delay
    setTimeout(() => {
      res.json({
        success: true,
        message: 'SMS sent successfully',
        smsId: 'SMS' + Date.now()
      });
    }, 1000);

  } catch (error) {
    console.error('SMS error:', error);
    res.json({ success: false, message: 'SMS sending failed' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Email and SMS services are ready');
});