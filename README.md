# Lifeshield Insurance Website

A complete, production-ready insurance service platform with frontend and backend.

## 📋 Project Overview

Lifeshield Insurance is a digital platform that allows customers to explore various life insurance plans and submit enquiries. The website provides information about different insurance products and collects customer details through a professional enquiry form.

### Features

✅ **Beautiful Landing Page** - Hero section with call-to-action buttons
✅ **Insurance Plans Display** - 6 different insurance products with detailed cards
✅ **Customer Enquiry Form** - Comprehensive form with validation
✅ **Backend API** - Express.js server with RESTful endpoints
✅ **Data Storage** - JSON file storage (upgradeable to MongoDB)
✅ **Responsive Design** - Mobile-friendly interface
✅ **Form Validation** - Client-side and server-side validation

---

## 📁 Project Structure

```
lifeshield-insurance/
├── index.html              # Landing page
├── form.html               # Enquiry form page
├── style.css               # Main styling
├── script.js               # Frontend JavaScript
├── server.js               # Node.js backend server
├── package.json            # NPM dependencies
├── .env                    # Environment configuration
├── .gitignore             # Git ignore file
├── README.md              # This file
└── data/
    └── enquiries.json     # Enquiry database (auto-created)
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Modern web browser

### Installation

1. **Extract the project folder**
   ```bash
   cd lifeshield-insurance
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the backend server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Landing page: `http://localhost:3000`

---

## 📄 Pages & Features

### 1. **Landing Page (index.html)**
   - Navigation header with logo
   - Hero section with CTA buttons
   - 6 insurance plan cards
   - About us section
   - Contact information
   - Responsive footer

### 2. **Enquiry Form (form.html)**
   - Personal information fields
   - Insurance details section
   - Plan selection dropdown
   - Real-time form validation
   - Success message on submission
   - Mobile responsive


---

## 🔧 Backend API Endpoints

### Health Check
```
GET /api/health
```

### Submit Enquiry
```
POST /api/enquiries
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "mobile": "9876543210",
  "age": 35,
  "occupation": "Software Engineer",
  "planType": "Term Insurance Plan",
  "coverageAmount": 500000,
  "familyMembers": 4,
  "comments": "Looking for affordable coverage"
}
```


---

## 📊 Form Validation Rules

### Personal Information
- **Full Name**: Minimum 2 characters (Required)
- **Email**: Valid email format (Required)
- **Mobile**: Exactly 10 digits (Required)
- **Age**: Between 18-75 years (Required)
- **Occupation**: Minimum 2 characters (Required)

### Insurance Details
- **Plan Type**: Must select a plan (Required)
- **Coverage Amount**: Minimum ₹100,000 (Required)
- **Family Members**: 1-10 members (Required)

---

## 🎨 Customization

### Change Brand Colors
Edit the CSS variables in `style.css`:
```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #0052a3;
    --accent-color: #ff6b35;
    /* ... other colors ... */
}
```

### Add New Insurance Plans
1. Add plan card in `index.html` (plans-grid section)
2. Add plan option in `form.html` (planType select)
3. Update server.js if adding new fields

### Database Upgrade to MongoDB
1. Install mongoose: `npm install mongoose`
2. Create MongoDB connection in server.js
3. Create Mongoose schemas for enquiries
4. Replace file operations with MongoDB queries

---

## 🔐 Security Features

✅ Input validation (client & server)
✅ Email format validation
✅ Phone number format validation
✅ CORS enabled for cross-origin requests
✅ Environment configuration for sensitive data

### Production Deployment

For production deployment:

1. **Update .env**
   ```
   NODE_ENV=production
   PORT=80
   CORS_ORIGIN=https://yourdomain.com
   ```

2. **Use a reverse proxy** (Nginx, Apache)

3. **Enable HTTPS** (SSL/TLS certificate)


5. **Set up database**:
   - Switch from JSON to MongoDB/PostgreSQL
   - Set up database backups
   - Enable database authentication

6. **Email notifications**:
   - Configure SMTP settings in .env
   - Send confirmation emails to customers

---

## 📈 Future Enhancements

- [x] Basic landing page
- [x] Enquiry form with validation
- [x] Backend API
- [ ] Email notifications
- [ ] Online payment integration
- [ ] Customer login portal
- [ ] Policy tracking system
- [ ] Chat support
- [ ] SMS notifications
- [ ] Premium calculator
- [ ] AI recommendation system
- [ ] PDF report generation
- [ ] Email verification
- [ ] Password reset functionality

---

## 🐛 Troubleshooting

### Server won't start
- Check if port 3000 is available
- Ensure Node.js is installed: `node --version`
- Clear npm cache: `npm cache clean --force`

### Form submission fails
- Verify backend server is running
- Check browser console for errors
- Ensure CORS is enabled in server.js


### Styling issues
- Clear browser cache (Ctrl+Shift+Delete)
- Verify CSS files are in the same directory
- Check browser console for CSS errors

---

## 📝 Database Schema

### Enquiry Object
```javascript
{
  id: String,                    // Unique timestamp-based ID
  fullName: String,              // Customer full name
  email: String,                 // Customer email
  mobile: String,                // 10-digit mobile number
  age: Number,                   // Customer age
  occupation: String,            // Customer occupation
  planType: String,              // Selected insurance plan
  coverageAmount: Number,        // Required coverage in rupees
  familyMembers: Number,         // Number of family members
  comments: String,              // Additional comments
  status: String,                // pending, contacted, converted
  submittedAt: DateTime,         // Submission timestamp
  respondedAt: DateTime,         // Response timestamp (null if not responded)
}
```

---

## 📞 Support & Contact

For issues and support:
- Email: support@lifeshield.com
- Phone: 1-800-SHIELD-1
- Website: www.lifeshield.com

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## ✨ Built With

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: JSON (File-based), MongoDB-ready
- **Tools**: Visual Studio Code, Git, npm

---

## 🎓 Learning Resources

This project covers:
- Responsive web design
- RESTful API design
- Form validation (client & server)
- CORS handling
- File I/O operations
- Data visualization
- CSV export functionality

---

**Last Updated**: 2024
**Version**: 1.0.0
