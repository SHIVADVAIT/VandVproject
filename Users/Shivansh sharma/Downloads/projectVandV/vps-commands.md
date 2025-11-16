# VPS Commands Reference Guide

## 5 Essential Linux Commands for VPS Management

### 1. PM2 Process Manager Commands
```bash
# Install PM2 globally
npm install -g pm2

# Start an application
pm2 start app.js --name "my-app"

# Start with npm
pm2 start npm --name "api-server" -- start

# Restart application
pm2 restart my-app

# Stop application
pm2 stop my-app

# Delete application from PM2
pm2 delete my-app

# List all running processes
pm2 list

# Monitor processes in real-time
pm2 monit

# View logs
pm2 logs my-app

# Save PM2 process list (survive reboots)
pm2 save

# Setup PM2 to start on boot
pm2 startup

# Reload app with zero downtime
pm2 reload my-app
```

### 2. UFW (Uncomplicated Firewall) Commands
```bash
# Enable firewall
sudo ufw enable

# Disable firewall
sudo ufw disable

# Check firewall status
sudo ufw status

# Allow specific port
sudo ufw allow 3000

# Allow HTTP (port 80)
sudo ufw allow http
sudo ufw allow 80

# Allow HTTPS (port 443)
sudo ufw allow https
sudo ufw allow 443

# Allow SSH (port 22)
sudo ufw allow ssh
sudo ufw allow 22

# Deny specific port
sudo ufw deny 8080

# Delete a rule
sudo ufw delete allow 3000

# Allow from specific IP
sudo ufw allow from 192.168.1.100

# Allow port range
sudo ufw allow 3000:4000/tcp

# Reset firewall (remove all rules)
sudo ufw reset

# Show numbered rules
sudo ufw status numbered
```

### 3. Nginx Web Server Commands
```bash
# Start Nginx
sudo systemctl start nginx

# Stop Nginx
sudo systemctl stop nginx

# Restart Nginx
sudo systemctl restart nginx

# Reload Nginx (without dropping connections)
sudo systemctl reload nginx

# Enable Nginx to start on boot
sudo systemctl enable nginx

# Check Nginx status
sudo systemctl status nginx

# Test Nginx configuration for syntax errors
sudo nginx -t

# View Nginx access logs
sudo tail -f /var/log/nginx/access.log

# View Nginx error logs
sudo tail -f /var/log/nginx/error.log

# Edit default Nginx configuration
sudo nano /etc/nginx/sites-available/default

# Create new site configuration
sudo nano /etc/nginx/sites-available/myapp

# Enable site (create symbolic link)
sudo ln -s /etc/nginx/sites-available/myapp /etc/nginx/sites-enabled/

# Disable site (remove symbolic link)
sudo rm /etc/nginx/sites-enabled/myapp

# Check Nginx version
nginx -v
```

### 4. journalctl (System Logs) Commands
```bash
# View all logs
sudo journalctl

# View logs for specific service
sudo journalctl -u nginx
sudo journalctl -u ssh

# Follow logs in real-time
sudo journalctl -f

# View logs since boot
sudo journalctl -b

# View logs from last hour
sudo journalctl --since "1 hour ago"

# View logs from specific date
sudo journalctl --since "2025-01-01" --until "2025-01-02"

# View kernel logs
sudo journalctl -k

# Show only errors
sudo journalctl -p err

# Clear old logs (keep last 2 days)
sudo journalctl --vacuum-time=2d

# Show disk usage by logs
sudo journalctl --disk-usage

# View logs with pagination
sudo journalctl --no-pager

# Export logs to file
sudo journalctl -u nginx > nginx-logs.txt
```

### 5. System Resource Monitoring Commands
```bash
# Check disk usage
df -h

# Check disk usage of current directory
du -sh *

# Check memory usage
free -h

# Check CPU and memory usage (top)
top

# Better alternative to top
htop

# Check running processes
ps aux

# Find process by name
ps aux | grep node

# Kill process by PID
kill 1234

# Force kill process
kill -9 1234

# Kill process by name
pkill node

# Check system uptime
uptime

# Check network connections
netstat -tulpn

# Alternative to netstat
ss -tulpn

# Check which process is using a port
sudo lsof -i :3000

# Check system information
uname -a

# Check CPU information
lscpu

# Check memory information
cat /proc/meminfo

# Check system load average
cat /proc/loadavg
```

## Quick Setup Script for New VPS

```bash
#!/bin/bash

# Update system packages
sudo apt update && sudo apt upgrade -y

# Install Node.js (using NodeSource)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt install -y nginx

# Setup UFW Firewall
sudo ufw allow ssh
sudo ufw allow http
sudo ufw allow https
sudo ufw enable

# Setup PM2 to start on boot
pm2 startup

echo "✅ VPS setup completed!"
```

## Common Deployment Workflow

```bash
# 1. SSH into VPS
ssh user@your-vps-ip

# 2. Navigate to application directory
cd /var/www/my-app

# 3. Pull latest code
git pull origin main

# 4. Install dependencies
npm ci --production

# 5. Build application
npm run build

# 6. Restart with PM2
pm2 restart my-app

# 7. Check status
pm2 status

# 8. View logs
pm2 logs my-app --lines 50
```

## Nginx Reverse Proxy Configuration Example

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Security Best Practices

1. **Change default SSH port** (edit `/etc/ssh/sshd_config`)
2. **Disable root login** via SSH
3. **Use SSH keys** instead of passwords
4. **Enable firewall** (UFW)
5. **Keep system updated** (`sudo apt update && sudo apt upgrade`)
6. **Use fail2ban** to prevent brute force attacks
7. **Setup SSL certificates** with Let's Encrypt (Certbot)
8. **Regular backups** of application and database

## Troubleshooting Commands

```bash
# Check if port is in use
sudo lsof -i :3000

# Check Nginx error logs
sudo tail -100 /var/log/nginx/error.log

# Check system resources
htop

# Check disk space
df -h

# Clear cache
sudo apt clean

# Restart all services
sudo systemctl restart nginx
pm2 restart all

# Check for zombie processes
ps aux | grep defunct
```
