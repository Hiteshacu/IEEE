# IEEE Student Branch Backend API

This is the backend API for the IEEE Student Branch website built with Node.js, Express, and MongoDB.

## Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **User Management**: User registration, login, profile management
- **Event Management**: Create, update, delete events with registration system
- **Publication Management**: Submit, approve, and manage publications
- **Society Management**: Manage different IEEE societies and their members
- **Notification System**: In-app, email, and push notifications
- **File Upload**: Support for images and documents
- **Dashboard Analytics**: Statistics and insights for admins

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Email**: Nodemailer
- **Push Notifications**: Firebase Cloud Messaging
- **Environment Variables**: dotenv

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file and configure the following variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ieee-student-branch
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Firebase Configuration
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY_ID=your_private_key_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
```

4. Start MongoDB service on your machine

5. Run the development server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/fcm-token` - Update FCM token

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (Admin)
- `PUT /api/events/:id` - Update event (Admin)
- `DELETE /api/events/:id` - Delete event (Admin)
- `POST /api/events/:id/register` - Register for event
- `DELETE /api/events/:id/register` - Unregister from event
- `POST /api/events/:id/photos` - Add photos to event (Admin)
- `POST /api/events/:id/feedback` - Add event feedback

### Publications
- `GET /api/publications` - Get all publications
- `GET /api/publications/:id` - Get single publication
- `POST /api/publications` - Submit publication
- `PUT /api/publications/:id` - Update publication
- `DELETE /api/publications/:id` - Delete publication (Admin)
- `PUT /api/publications/:id/approve` - Approve publication (Admin)
- `PUT /api/publications/:id/reject` - Reject publication (Admin)

### Societies
- `GET /api/societies` - Get all societies
- `GET /api/societies/:name` - Get single society
- `POST /api/societies` - Create society (Admin)
- `PUT /api/societies/:name` - Update society (Admin)
- `POST /api/societies/:name/members` - Add member (Admin)
- `DELETE /api/societies/:name/members/:userId` - Remove member (Admin)

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark notification as read
- `PUT /api/notifications/read-all` - Mark all as read
- `POST /api/notifications` - Create notification (Admin)

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Deactivate user (Admin)
- `PUT /api/users/:id/role` - Update user role (Admin)

## Database Models

### User
- Personal information (name, email, student ID, department, year)
- Authentication (password, role)
- Profile (bio, profile image, societies, position)
- Achievements and FCM token

### Event
- Event details (title, description, date, venue, type)
- Participants and organizers
- Photos, feedback, and certificates
- Registration system with limits

### Publication
- Publication metadata (title, authors, journal, DOI)
- Approval workflow
- Download and citation tracking

### Society
- Society information (name, description, mission, vision)
- Officers and members
- Events, publications, and achievements
- Gallery and resources

### Notification
- Notification content and metadata
- Delivery status tracking
- Target audience configuration

## Deployment

### Using Render/Heroku

1. Create a new web service
2. Connect your GitHub repository
3. Set environment variables in the dashboard
4. Deploy the application

### Using MongoDB Atlas

1. Create a MongoDB Atlas cluster
2. Get the connection string
3. Update `MONGODB_URI` in your environment variables

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Role-based access control
- Input validation and sanitization
- CORS configuration
- Environment variable protection

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.
