# 🐳 Docker Setup Guide

This guide will help you run the full-stack application using Docker.

## 📋 Prerequisites

- [Docker](https://docs.docker.com/get-docker/) installed on your system
- [Docker Compose](https://docs.docker.com/compose/install/) installed on your system

## 🚀 Quick Start

### 1. Clone and Navigate

```bash
git clone <your-repo-url>
cd full-stack
```

### 2. Start the Application

```bash
# Start both services
docker-compose up --build

# Or start in background (detached mode)
docker-compose up --build -d
```

### 3. Access the Application

- **Frontend**: http://localhost:3010
- **Backend API**: http://localhost:5000

## 🛠️ Development Commands

### Start Services

```bash
docker-compose up
```

### Start in Background

```bash
docker-compose up -d
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Stop Services

```bash
docker-compose down
```

### Rebuild and Start

```bash
docker-compose up --build
```

### Restart Services

```bash
docker-compose restart
```

## 📁 Project Structure

```
full-stack/
├── docker-compose.yml          # Main Docker configuration
├── backend-ts/                 # Backend service (port 5000)
│   └── Dockerfile
├── frontend-ts/                # Frontend service (port 3010)
│   └── Dockerfile
└── DOCKER_README.md            # This file
```

## 🔧 Service Details

### Backend Service

- **Port**: 5000
- **Technology**: Node.js + TypeScript
- **Features**: API endpoints, data generation, caching

### Frontend Service

- **Port**: 3010
- **Technology**: React + TypeScript
- **Features**: Modern UI, virtualization, responsive design

## 🌐 Network Configuration

- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:3010
- **Internal Communication**: Services communicate via Docker network

## 📝 Environment Variables

The application uses these environment variables:

```yaml
# Backend
NODE_ENV=development
PORT=5000

# Frontend
NODE_ENV=development
PORT=3010
REACT_APP_API_URL=http://localhost:5000
```

## 🐛 Troubleshooting

### Port Already in Use

If you get a port conflict error:

```bash
# Stop all Docker containers
docker-compose down

# Check what's using the ports
sudo lsof -i :5000
sudo lsof -i :3010
```

### Rebuild Everything

```bash
# Remove all containers and images
docker-compose down --volumes --remove-orphans
docker system prune -a -f

# Start fresh
docker-compose up --build
```

### View Container Status

```bash
docker-compose ps
```

### Access Container Shell

```bash
# Backend container
docker-compose exec backend sh

# Frontend container
docker-compose exec frontend sh
```

## 🚀 Production Deployment

For production, modify the docker-compose.yml:

```yaml
environment:
  - NODE_ENV=production
```

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Project README](./README.md) - Main project documentation
- [SOLUTION.md](./SOLUTION.md) - Technical solution details

## 🆘 Need Help?

If you encounter issues:

1. Check the logs: `docker-compose logs -f`
2. Ensure Docker is running
3. Verify ports 5000 and 3010 are available
4. Try rebuilding: `docker-compose up --build`

---

**Happy coding! 🎉**
