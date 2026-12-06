
# 🚀 AutoDeploy - Automated CI/CD Pipeline

![CI/CD Pipeline](https://github.com/bhagydev/AutoDeploy/actions/workflows/ci-cd.yml/badge.svg)

## 📌 Project Overview

AutoDeploy is a DevOps project that demonstrates automated application testing, Docker containerization, and continuous integration using GitHub Actions.

The project automates the build and testing process whenever code changes are pushed to GitHub.

## 🛠️ Technologies Used

- Node.js
- Express.js
- Docker
- Git
- GitHub
- GitHub Actions
- Supertest
- YAML

## ✨ Key Features

- Automated application testing
- REST API endpoints
- Application health monitoring endpoint
- Docker containerization
- Automated Docker image building
- Container health validation
- GitHub Actions workflow
- Container logs on workflow failure

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub Repository]
    B --> C[GitHub Actions]
    C --> D[Install Dependencies]
    D --> E[Automated Testing]
    E --> F[Build Docker Image]
    F --> G[Run Docker Container]
    G --> H[Health Check]
    H --> I[Successful Build]
```

## 📂 Project Structure

```text
AutoDeploy/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── app.js
├── test.js
├── Dockerfile
├── .dockerignore
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Local Installation

Clone the repository:

```bash
git clone https://github.com/bhagydev/AutoDeploy.git
cd AutoDeploy
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
node app.js
```

Open in your browser:

http://localhost:3000

## 🧪 Automated Testing

```bash
npm test
```

The automated tests validate:

- Home page response
- Application health check
- HTTP status codes

## 🐳 Docker Setup

Build the Docker image:

```bash
docker build -t autodeploy:latest .
```

Run the Docker container:

```bash
docker run -d -p 3000:3000 autodeploy:latest
```

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Welcome message |
| GET | /health | Application health status |

## 🔄 CI Pipeline

The GitHub Actions workflow automatically:

1. Checks out the repository.
2. Configures Node.js.
3. Installs dependencies.
4. Runs automated tests.
5. Builds the Docker image.
6. Starts the Docker container.
7. Validates application health.

## 📊 Project Status

- Application development: Completed
- Automated testing: Completed
- Docker image build: Completed
- Continuous integration: Completed
- Container health validation: Completed
- Cloud deployment: Planned

## 🎯 Future Improvements

- Automated cloud deployment
- Docker Hub integration
- Monitoring and logging dashboard
- Kubernetes deployment

## 👩‍💻 Author

Developed by Bhagydev

GitHub: https://github.com/bhagydev

![CI/CD Pipeline](https://github.com/bhagydev/AutoDeploy/actions/workflows/ci-cd.yml/badge.svg)
