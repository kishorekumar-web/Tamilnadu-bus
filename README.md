# Tamil Nadu Ticket Booking System

A complete ticket booking system for Tamil Nadu State Transport Corporation with payment, email, and SMS confirmations.

## 🚀 Deployment Options

### Option 1: Railway (Recommended - Free & Easy)

#### 1. Create Railway Account
- Go to [railway.app](https://railway.app)
- Sign up with GitHub

#### 2. Deploy from GitHub
- Connect your GitHub repository
- Railway will automatically detect Node.js and deploy
- Your app will be live at `https://your-project-name.up.railway.app`

#### 3. Environment Variables
Set these in Railway dashboard:
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
```

### Option 2: Render (Free Tier Available)

#### 1. Create Render Account
- Go to [render.com](https://render.com)
- Connect your GitHub

#### 2. Create Web Service
- Choose "Web Service"
- Connect your repository
- Set build command: `npm install`
- Set start command: `npm start`
- Add environment variables

### Option 3: Heroku

#### 1. Install Heroku CLI
```bash
npm install -g heroku
heroku login
```

#### 2. Deploy
```bash
heroku create your-app-name
git push heroku main
```

#### 3. Set Environment Variables
```bash
heroku config:set EMAIL_USER=your-email@gmail.com
heroku config:set EMAIL_PASS=your-gmail-app-password
```

## 📧 Email Setup

### Gmail Configuration
1. **Enable 2-Factor Authentication** on your Google account
2. **Generate App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
   - Use this password (not your regular password)

### Environment Variables
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-character-app-password
```

## 📱 SMS Setup (Optional)

For production SMS, integrate with:
- **Twilio**: Professional SMS service
- **AWS SNS**: Amazon's SMS service
- **MSG91**: Indian SMS provider

## 🧪 Testing Locally

```bash
# Install dependencies
npm install

# Start server
npm start

# Open in browser
# http://localhost:3000
```

## 📁 Project Structure

```
├── index.html          # Main HTML page
├── style.css           # Styling
├── script.js           # Frontend JavaScript
├── server.js           # Backend server
├── package.json        # Dependencies
├── tamilnadu-logo.svg  # Logo
└── README.md          # This file
```

## 🌟 Features

- ✅ Bus search and booking
- ✅ Secure payment processing
- ✅ Email confirmations
- ✅ SMS notifications
- ✅ Responsive design
- ✅ Tamil Nadu government branding
- ✅ Production-ready deployment

## 🔧 Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Email**: Nodemailer with Gmail SMTP
- **SMS**: Mock implementation (ready for real service)
- **Deployment**: Railway/Render/Heroku ready

## 🚀 Quick Deploy

1. **Push to GitHub**
2. **Connect to Railway** (recommended)
3. **Set environment variables**
4. **Your app is live!**

---

**Built for Tamil Nadu State Transport Corporation** 🚌✨

### 4. SMS Configuration
For production SMS, integrate with services like:
- Twilio
- AWS SNS
- MSG91

Currently uses mock SMS for demonstration.

## Usage

1. Start both servers:
   - Frontend: `python -m http.server 8000`
   - Backend: `node server.js`

2. Open `http://localhost:8000` in your browser

3. Search for buses, book tickets, and receive confirmations

## API Endpoints

- `POST /send-email` - Send booking confirmation email
- `POST /send-sms` - Send booking confirmation SMS
- `GET /health` - Server health check

## Technologies Used

- HTML5, CSS3, JavaScript (ES6+)
- Node.js with Express
- Nodemailer for email
- EmailJS for client-side email fallback
- Responsive design with CSS Grid/Flexbox