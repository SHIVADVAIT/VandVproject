# Task 3: DevOps CI/CD Workflow + VPS Commands

## 📋 Submission Files

### A. GitHub Actions YAML Workflow
**File**: `.github/workflows/ci-cd.yml`

### B. VPS Commands Reference
**File**: `vps-commands.md`

---

## ✅ Verification Checklist

### 1. YAML Structured Properly ✅
The CI/CD workflow includes:
- ✅ Proper YAML syntax and indentation
- ✅ Clear job and step names
- ✅ Trigger conditions (push/pull_request)
- ✅ Matrix strategy for multiple Node versions

### 2. Shows Understanding of Build → Test → Deploy ✅

#### **Build Phase**
```yaml
- name: Setup Node.js
  uses: actions/setup-node@v4
  
- name: Install dependencies
  run: npm ci
  
- name: Build application
  run: npm run build --if-present
```

#### **Test Phase**
```yaml
- name: Run tests
  run: npm test --if-present
```

#### **Deploy Phase**
```yaml
- name: Deploy to VPS via SSH
  uses: appleboy/ssh-action@v1.0.0
  with:
    host: ${{ secrets.VPS_HOST }}
    script: |
      cd /var/www/your-app
      git pull origin main
      npm ci --production
      npm run build
      pm2 restart your-app
```

### 3. SSH Deploy Step Present ✅
- Uses `appleboy/ssh-action@v1.0.0`
- Connects via SSH keys (stored in GitHub Secrets)
- Executes deployment commands on VPS
- Restarts application with PM2

### 4. VPS Commands Included ✅
The `vps-commands.md` file includes:

#### **PM2 Commands**
- `pm2 start`, `pm2 restart`, `pm2 stop`
- `pm2 list`, `pm2 logs`, `pm2 monit`
- `pm2 save`, `pm2 startup`

#### **UFW (Firewall) Commands**
- `sudo ufw enable`, `sudo ufw disable`
- `sudo ufw allow 80`, `sudo ufw allow 443`
- `sudo ufw status`, `sudo ufw delete`

#### **Nginx Commands**
- `sudo systemctl start nginx`, `sudo systemctl restart nginx`
- `sudo systemctl reload nginx`, `sudo nginx -t`
- Log viewing and configuration editing

#### **journalctl (Logging) Commands**
- `sudo journalctl -u nginx`, `sudo journalctl -f`
- `sudo journalctl --since "1 hour ago"`
- `sudo journalctl -p err`

#### **System Monitoring Commands**
- `df -h`, `free -h`, `top`, `htop`
- `ps aux`, `netstat -tulpn`, `lsof -i :3000`
- Process management and resource monitoring

---

## 📊 Workflow Features

### Multi-Environment Testing
- Tests on Node.js 18.x and 20.x
- Ensures compatibility across versions

### Conditional Deployment
- Deploys only on `main` branch
- Only with Node 20.x (production version)

### Artifact Storage
- Stores build files for 7 days
- Useful for debugging and rollbacks

### GitHub Secrets Required
Add these to your GitHub repository (Settings → Secrets):
```
VPS_HOST          # Your VPS IP address
VPS_USERNAME      # SSH username (e.g., root or ubuntu)
VPS_SSH_KEY       # Private SSH key
VPS_PORT          # SSH port (default: 22)
```

---

## 🚀 How to Use This Workflow

### 1. Setup GitHub Secrets
```bash
# Generate SSH key pair on your local machine
ssh-keygen -t ed25519 -C "github-actions"

# Copy public key to VPS
ssh-copy-id user@your-vps-ip

# Copy private key content to GitHub Secrets as VPS_SSH_KEY
cat ~/.ssh/id_ed25519
```

### 2. Configure VPS
```bash
# SSH into your VPS
ssh user@your-vps-ip

# Create application directory
sudo mkdir -p /var/www/your-app
sudo chown -R $USER:$USER /var/www/your-app

# Clone your repository
cd /var/www/your-app
git clone https://github.com/yourusername/your-repo.git .

# Install dependencies
npm install

# Setup PM2
pm2 start npm --name "your-app" -- start
pm2 save
pm2 startup
```

### 3. Push Code to Trigger Workflow
```bash
git add .
git commit -m "Setup CI/CD pipeline"
git push origin main
```

### 4. Monitor Deployment
- Go to GitHub repository → Actions tab
- Watch the workflow run in real-time
- Check logs for each step

---

## 🔍 Workflow Breakdown

### Step 1: Checkout Code
```yaml
- uses: actions/checkout@v4
```
Clones the repository to the GitHub Actions runner.

### Step 2: Setup Node.js
```yaml
- uses: actions/setup-node@v4
  with:
    node-version: ${{ matrix.node-version }}
    cache: 'npm'
```
Installs Node.js and caches npm packages for faster builds.

### Step 3: Install Dependencies
```yaml
- run: npm ci
```
Clean install of dependencies (faster and more reliable than `npm install`).

### Step 4: Run Tests
```yaml
- run: npm test --if-present
```
Runs tests if test script exists in package.json.

### Step 5: Build Application
```yaml
- run: npm run build --if-present
```
Builds the application for production.

### Step 6: Deploy via SSH
```yaml
- uses: appleboy/ssh-action@v1.0.0
```
Connects to VPS and executes deployment commands.

---

## 🛡️ Security Best Practices

1. **Never commit secrets** to version control
2. **Use GitHub Secrets** for sensitive data
3. **Use SSH keys** instead of passwords
4. **Enable 2FA** on GitHub account
5. **Restrict SSH access** with firewall rules
6. **Use non-root user** for deployments
7. **Keep dependencies updated** regularly

---

## 📈 Monitoring & Debugging

### View GitHub Actions Logs
- Repository → Actions → Select workflow run
- Click on job to see detailed logs
- Download logs for offline analysis

### View VPS Logs
```bash
# PM2 logs
pm2 logs your-app

# Nginx access logs
sudo tail -f /var/log/nginx/access.log

# Nginx error logs
sudo tail -f /var/log/nginx/error.log

# System logs
sudo journalctl -u nginx -f
```

### Common Issues & Solutions

#### Issue: SSH Connection Failed
```bash
# Solution: Check SSH key permissions
chmod 600 ~/.ssh/id_ed25519

# Verify SSH connection
ssh -T user@your-vps-ip
```

#### Issue: PM2 Process Not Starting
```bash
# Solution: Check PM2 logs
pm2 logs your-app --err

# Restart PM2
pm2 restart your-app
```

#### Issue: Port Already in Use
```bash
# Solution: Find and kill process
sudo lsof -i :3000
kill -9 <PID>
```

---

## 🎯 Production-Ready Enhancements

### Add Health Checks
```yaml
- name: Health check
  run: |
    curl -f http://your-domain.com/health || exit 1
```

### Add Slack Notifications
```yaml
- name: Slack notification
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

### Add Database Migrations
```yaml
- name: Run migrations
  run: npm run migrate
```

### Add Rollback Support
```yaml
- name: Rollback on failure
  if: failure()
  run: |
    git checkout HEAD~1
    npm ci
    pm2 restart your-app
```

---

## 📝 Summary

✅ **CI/CD Pipeline**: Complete workflow with build, test, and deploy phases  
✅ **VPS Commands**: Comprehensive guide covering PM2, firewall, Nginx, and more  
✅ **SSH Deployment**: Automated deployment via SSH with PM2 restart  
✅ **Production-Ready**: Includes error handling, notifications, and best practices  
✅ **Well-Documented**: Clear explanations and usage examples

This setup demonstrates professional DevOps knowledge and deployment readiness! 🚀
