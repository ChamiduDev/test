# Ceylon Black Taxi Backend - Replit Deployment Guide

## Prerequisites
1. A Replit account
2. MongoDB Atlas account (for database)
3. Email service credentials (Gmail recommended)

## Step-by-Step Deployment

### 1. Create New Replit Project
1. Go to [replit.com](https://replit.com)
2. Click "Create Repl"
3. Choose "Node.js" template
4. Name your project (e.g., "ceylon-black-taxi-backend")

### 2. Upload Backend Code
1. Delete the default files in your Repl
2. Upload all files from the `backend/` folder
3. Or use Git: `git clone https://github.com/your-repo/ceylon-black-taxi.git`

### 3. Set Up Environment Variables
In Replit, go to "Tools" → "Secrets" and add:

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ceylon_black_taxi
JWT_SECRET=your_super_secret_jwt_key_here
EMAIL_SERVICE=gmail
EMAIL_USERNAME=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
PORT=3000
NODE_ENV=production
CORS_ORIGIN=*
```

### 4. Install Dependencies
In the Replit shell:
```bash
npm install
```

### 5. Set Up MongoDB Atlas
1. Create a free MongoDB Atlas account
2. Create a new cluster
3. Create a database user
4. Get your connection string
5. Replace the MONGO_URI in secrets

### 6. Seed the Database
```bash
npm run seed
```

### 7. Create Admin User
```bash
npm run create-admin
```

### 8. Run the Application
Click the "Run" button in Replit

### 9. Get Your Replit URL
- Your app will be available at: `https://your-repl-name.your-username.repl.co`
- The API base URL will be: `https://your-repl-name.your-username.repl.co/api`

## Update Flutter App Configuration

After deployment, update the BASE_URL in your Flutter app:

```dart
// In lib/services/api_service.dart
static const String BASE_URL = 'https://your-repl-name.your-username.repl.co/api';
```

## Troubleshooting

### Common Issues:
1. **MongoDB Connection Error**: Check your MONGO_URI and network access
2. **Port Issues**: Replit automatically assigns ports, use process.env.PORT
3. **CORS Errors**: Ensure CORS_ORIGIN is set correctly
4. **Email Issues**: Use Gmail App Passwords, not regular passwords

### Replit-Specific Notes:
- Replit provides a free tier with limitations
- Your app will sleep after inactivity
- Consider upgrading for production use
- Use Replit's built-in database for development

## Security Considerations
1. Never commit sensitive data to version control
2. Use strong JWT secrets
3. Enable MongoDB Atlas network access restrictions
4. Use environment variables for all sensitive data

## Monitoring
- Check Replit's built-in logs
- Monitor MongoDB Atlas dashboard
- Set up error tracking (optional)

## Next Steps
1. Test all API endpoints
2. Update Flutter app with new API URL
3. Test the complete flow
4. Set up monitoring and alerts
