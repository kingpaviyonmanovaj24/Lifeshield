# Deployment Guide

This guide provides step-by-step instructions for deploying the Lifeshield Insurance website to various platforms.

---

## 🚀 Deployment Options

### 1. **Heroku Deployment**

#### Prerequisites
- Heroku account (free tier available)
- Heroku CLI installed

#### Steps

1. **Login to Heroku**
   ```bash
   heroku login
   ```

2. **Create a Heroku app**
   ```bash
   heroku create lifeshield-insurance
   ```

3. **Push code to Heroku**
   ```bash
   git push heroku main
   ```

4. **Access your app**
   ```
   https://lifeshield-insurance.herokuapp.com
   ```

#### Procfile
Create a `Procfile` in the root directory:
```
web: node server.js
```

---

### 2. **Netlify Deployment** (Frontend Only)

#### Prerequisites
- Netlify account
- Netlify CLI (optional)

#### Steps

1. **Using Netlify Dashboard**
   - Go to netlify.com
   - Click "New site from Git"
   - Connect your repository
   - Set build command: (leave empty for static files)
   - Set publish directory: `.` (root)
   - Deploy

2. **Update API URL**
   In `script.js`, update:
   ```javascript
   const API_URL = 'https://your-backend-url/api';
   ```

---

### 3. **AWS Elastic Beanstalk**

#### Prerequisites
- AWS account
- AWS CLI installed

#### Steps

1. **Initialize Elastic Beanstalk**
   ```bash
   eb init -p node.js-14 lifeshield-insurance
   ```

2. **Create environment**
   ```bash
   eb create production
   ```

3. **Deploy**
   ```bash
   eb deploy
   ```

4. **Open application**
   ```bash
   eb open
   ```

---

### 4. **DigitalOcean App Platform**

#### Prerequisites
- DigitalOcean account
- GitHub repository

#### Steps

1. **Connect GitHub repository**
   - Go to DigitalOcean
   - Create new App
   - Select GitHub repository
   - Authorize GitHub

2. **Configure app settings**
   - Resource type: Node.js
   - Build command: `npm install`
   - Run command: `npm start`
   - Port: 3000

3. **Deploy**
   - Click "Deploy"
   - Wait for build to complete

---

### 5. **Docker Deployment**

#### Create Dockerfile

```dockerfile
FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --production

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
```

#### Create .dockerignore

```
node_modules
npm-debug.log
.git
.gitignore
README.md
.env
.DS_Store
```

#### Build and run

```bash
# Build image
docker build -t lifeshield-insurance .

# Run container
docker run -p 3000:3000 -e NODE_ENV=production lifeshield-insurance

# Or with Docker Compose
docker-compose up
```

---

### 6. **Traditional VPS** (Ubuntu)

#### Prerequisites
- VPS with Ubuntu 20.04 LTS
- SSH access
- Domain name

#### Steps

1. **Connect to VPS**
   ```bash
   ssh root@your_server_ip
   ```

2. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Clone repository**
   ```bash
   git clone https://github.com/your-repo/lifeshield-insurance.git
   cd lifeshield-insurance
   ```

4. **Install dependencies**
   ```bash
   npm install --production
   ```

5. **Set environment variables**
   ```bash
   cp .env.example .env
   nano .env  # Edit configuration
   ```

6. **Install PM2 (process manager)**
   ```bash
   sudo npm install -g pm2
   ```

7. **Start application**
   ```bash
   pm2 start server.js --name "lifeshield"
   pm2 startup
   pm2 save
   ```

8. **Install Nginx**
   ```bash
   sudo apt install nginx
   ```

9. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/default
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name your_domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

10. **Enable SSL with Let's Encrypt**
    ```bash
    sudo apt install certbot python3-certbot-nginx
    sudo certbot --nginx -d your_domain.com
    ```

---

### 7. **cPanel/Shared Hosting**

#### Steps

1. **Upload files**
   - Use File Manager or FTP
   - Upload all files except `node_modules`

2. **Create package.json**
   - Upload your package.json

3. **Install Node.js**
   - Go to "Setup Node.js App"
   - Select Node.js version
   - Set app startup file to `server.js`

4. **Configure domain**
   - Point domain to app

---

## 🔐 Security Checklist

- [ ] Set NODE_ENV=production
- [ ] Update CORS_ORIGIN to your domain
- [ ] Enable HTTPS/SSL
- [ ] Use environment variables for secrets
- [ ] Enable firewall rules
- [ ] Set up database backups
- [ ] Configure logging
- [ ] Add rate limiting
- [ ] Enable CSRF protection
- [ ] Use HTTPS everywhere

---

## 📊 Performance Optimization

### Compression
```bash
npm install compression
```

Add to server.js:
```javascript
const compression = require('compression');
app.use(compression());
```

### Caching Headers
```javascript
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=3600');
  next();
});
```

### Database Indexing
If using MongoDB:
```javascript
db.enquiries.createIndex({ email: 1 });
db.enquiries.createIndex({ status: 1 });
db.enquiries.createIndex({ submittedAt: -1 });
```

---

## 🔍 Monitoring

### Error Tracking (Sentry)
```bash
npm install @sentry/node
```

```javascript
const Sentry = require("@sentry/node");
Sentry.init({ dsn: "YOUR_SENTRY_DSN" });
```

### Logging
```bash
npm install winston
```

### Uptime Monitoring
- Use UptimeRobot
- Set up health check endpoint
- Configure notifications

---

## 📈 Scaling

1. **Load Balancing**
   - Use Nginx/HAProxy for load balancing
   - Deploy multiple instances

2. **Database Scaling**
   - Migrate to MongoDB Atlas
   - Implement read replicas
   - Use connection pooling

3. **Caching**
   - Implement Redis for caching
   - Cache static assets

4. **CDN**
   - Use CloudFront or Cloudflare
   - Cache frontend assets globally

---

## 🚨 Troubleshooting Deployment

### Port already in use
```bash
# Find and kill process
lsof -i :3000
kill -9 <PID>
```

### Module not found
```bash
npm install
npm install --production
```

### Memory issues
```bash
node --max-old-space-size=2048 server.js
```

### CORS errors
Update backend CORS settings:
```javascript
app.use(cors({
  origin: 'https://your-domain.com',
  credentials: true
}));
```

---

## 📞 Support

For deployment issues, refer to:
- Platform-specific documentation
- Node.js best practices
- Express.js deployment guide

---

**Last Updated**: 2024
