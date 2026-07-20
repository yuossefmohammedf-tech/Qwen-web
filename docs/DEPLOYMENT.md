# دليل النشر والتشغيل - منظومة إنجاز

## 1. إعداد خادم Nginx

يعمل Nginx كوكيل عكسي لتوجيه الطلبات:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Backend API
    location /api/ {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # Frontend
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

## 2. إدارة العمليات بـ PM2

### تثبيت PM2
```bash
npm install -g pm2
```

### تشغيل الباك إند
```bash
cd /path/to/backend
pm2 start "uvicorn app.main:app --host 0.0.0.0 --port 8000" --name enjaz-backend
```

### تشغيل الفرونت إند
```bash
cd /path/to/frontend
npm run build
pm2 start npm --name enjaz-frontend -- start
```

### حفظ وإعداد PM2 للإ启动 التلقائي
```bash
pm2 save
pm2 startup
```

## 3. سكربت النشر الآلي

```python
#!/usr/bin/env python3
# deploy_to_vps.py

import paramiko
import sys

def deploy():
    # SSH Configuration
    host = "your-vps-ip"
    username = "root"
    key_path = "ssh-key.key"
    
    # Connect to VPS
    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    client.connect(host, username=username, key_filename=key_path)
    
    # Transfer files
    sftp = client.open_sftp()
    
    # Upload backend
    sftp.put("backend/app/main.py", "/var/www/enjaz/backend/app/main.py")
    
    # Upload frontend
    sftp.put("frontend/package.json", "/var/www/enjaz/frontend/package.json")
    # ... upload other frontend files
    
    # Build and restart
    commands = [
        "cd /var/www/enjaz/frontend && npm run build",
        "pm2 restart enjaz-backend",
        "pm2 restart enjaz-frontend"
    ]
    
    for cmd in commands:
        stdin, stdout, stderr = client.exec_command(cmd)
        print(stdout.read().decode())
    
    client.close()
    print("Deployment completed successfully!")

if __name__ == "__main__":
    deploy()
```

## 4. متغيرات البيئة

### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@host:5432/enjaz_db
SUPABASE_URL=your-supabase-url
SUPABASE_KEY=your-supabase-key
MEGARECON_URL=https://megarecon.example.com
MEGARECON_USERNAME=your-username
MEGARECON_PASSWORD=your-password
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://your-domain.com/api
NEXT_PUBLIC_APP_NAME=منظومة إنجاز
```

## 5. قاعدة البيانات (Supabase PostgreSQL)

### إنشاء جدول الوكلاء
```sql
CREATE TABLE agents (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### إنشاء جدول الطلبات
```sql
CREATE TABLE orders (
    order_id VARCHAR(50) PRIMARY KEY,
    agent_id INTEGER REFERENCES agents(id),
    customer_name VARCHAR(255),
    customer_phone VARCHAR(20),
    city VARCHAR(100),
    address TEXT,
    status VARCHAR(50),
    total_amount DECIMAL(10, 2),
    delivery_fee DECIMAL(10, 2),
    net_amount DECIMAL(10, 2),
    order_date TIMESTAMP,
    uuid VARCHAR(100),
    is_deleted BOOLEAN DEFAULT FALSE,
    is_edited BOOLEAN DEFAULT FALSE,
    original_amount DECIMAL(10, 2)
);
```

## 6. المراقبة والصيانة

### عرض السجلات
```bash
pm2 logs enjaz-backend
pm2 logs enjaz-frontend
```

### مراقبة الأداء
```bash
pm2 monit
```

### إعادة التشغيل التلقائي عند الخطأ
PM2 يقوم بذلك تلقائياً، ولكن يمكن ضبطه:
```bash
pm2 set pm2:autorestart true
```
