# IEEE Student Branch Website

A full-stack web application for IEEE Student Branch management with React frontend and Node.js backend.

## 🚀 Features

### Frontend (React + TypeScript + TailwindCSS)
- **Modern UI/UX**: Responsive design with dark mode support
- **Interactive Hero Section**: Particle background with typing animation
- **Authentication**: JWT-based login/register system
- **Event Management**: Browse, register, and manage events
- **Publications**: Research paper management and display
- **Societies**: Individual pages for IEEE societies (Computer, Communication, WIE, SIGHT)
- **Team Management**: Office bearer profiles and information
- **Dashboard**: Personalized user dashboard with statistics
- **Achievements**: Timeline-style achievements display
- **Notifications**: Real-time notification system
- **Profile Management**: User profile editing and management

### Backend (Node.js + Express + MongoDB)
- **RESTful API**: Complete API for all frontend operations
- **Authentication**: JWT tokens with role-based access control
- **Database**: MongoDB with Mongoose ODM
- **File Upload**: Support for images and documents
- **Email Notifications**: Nodemailer integration
- **Push Notifications**: Firebase Cloud Messaging support
- **Admin Panel**: Administrative functions for content management

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **React Router DOM** for navigation
- **React Hook Form** with Yup validation
- **Axios** for API calls
- **React Hot Toast** for notifications
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Nodemailer** for emails
- **Firebase Admin** for push notifications
- **CORS** for cross-origin requests

## 📋 Prerequisites

Before running the project, make sure you have:

- **Node.js** (v16 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **Git** for version control

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd IEEE
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

Edit the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ieee-student-branch
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Email Configuration (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Firebase Configuration (Optional)
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY_ID=your_private_key_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Create environment file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

### 4. Database Setup

Make sure MongoDB is running on your system:

**For local MongoDB:**
```bash
# Start MongoDB service
mongod
```

**For MongoDB Atlas:**
- Create a cluster on [MongoDB Atlas](https://www.mongodb.com/atlas)
- Get your connection string
- Update `MONGODB_URI` in backend `.env` file

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📁 Project Structure

```
IEEE/
├── backend/                 # Node.js backend
│   ├── config/             # Configuration files
│   ├── middleware/         # Express middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── server.js          # Main server file
│   └── package.json       # Backend dependencies
├── frontend/              # React frontend
│   ├── public/           # Public assets
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── hooks/        # Custom hooks
│   │   ├── services/     # API services
│   │   ├── types/        # TypeScript types
│   │   ├── utils/        # Utility functions
│   │   └── context/      # React contexts
│   └── package.json      # Frontend dependencies
└── README.md             # This file
```

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev          # Start with nodemon (auto-reload)
npm start           # Start production server
```

### Frontend Development
```bash
cd frontend
npm start           # Start development server
npm run build       # Build for production
npm test           # Run tests
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Events
- `GET /api/events` - Get all events
- `POST /api/events` - Create event (Admin)
- `GET /api/events/:id` - Get single event
- `POST /api/events/:id/register` - Register for event

### Publications
- `GET /api/publications` - Get all publications
- `POST /api/publications` - Submit publication
- `PUT /api/publications/:id/approve` - Approve publication (Admin)

### Societies
- `GET /api/societies` - Get all societies
- `GET /api/societies/:name` - Get society details
- `POST /api/societies/:name/members` - Add member (Admin)

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/public/team` - Get team members
- `GET /api/users/public/leaderboard` - Get leaderboard

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)

**Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel --prod
```

**Netlify:**
```bash
# Build the project
cd frontend
npm run build

# Deploy the build folder to Netlify
```

### Backend Deployment (Render/Heroku)

**Render:**
1. Connect your GitHub repository
2. Set environment variables in Render dashboard
3. Deploy automatically

**Heroku:**
```bash
# Install Heroku CLI
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret

# Deploy
git push heroku main
```

### Database (MongoDB Atlas)
1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a database user
3. Whitelist your IP addresses
4. Get connection string and update environment variables

## 🔐 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ieee-student-branch
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 👥 Default Users

After running the application, you can create users through the registration page. The first user to register will need to be manually promoted to admin in the database.

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network access for MongoDB Atlas

2. **CORS Errors**
   - Ensure backend is running on port 5000
   - Check `REACT_APP_API_URL` in frontend `.env`

3. **Build Errors**
   - Clear node_modules and reinstall dependencies
   - Check Node.js version compatibility

4. **Authentication Issues**
   - Verify JWT_SECRET is set
   - Check token expiration settings

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

For support and questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation

## 🎯 Future Enhancements

- [ ] Mobile app development
- [ ] Advanced analytics dashboard
- [ ] Integration with IEEE Xplore
- [ ] Automated certificate generation
- [ ] Advanced notification system
- [ ] Multi-language support
- [ ] Progressive Web App (PWA) features

---

**Built with ❤️ for IEEE Student Branch Community**
