# Trading App

A full-stack trading application with React frontend and Node.js/Express backend.

## Project Structure

```
trading ooc/
├── backend/          # Node.js/Express API server
├── frontend/         # React/Vite application
├── .github/          # GitHub Actions workflows
└── docker/           # Docker configuration (optional)
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- GitHub account (for CI/CD)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env  # Configure your environment variables
npm run dev           # Development server
npm test             # Run tests
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev          # Development server
npm run build        # Production build
npm test            # Run tests
```

## GitHub Actions CI/CD

This project includes comprehensive GitHub Actions workflows for:

### 1. Continuous Integration (`ci.yml`)
- **Backend Testing**: Jest tests with MongoDB in-memory database
- **Frontend Testing**: Unit tests, linting, and build verification
- **End-to-End Testing**: Playwright tests
- **Coverage Reports**: Codecov integration

### 2. Deployment (`deploy.yml`)
Supports multiple deployment platforms:
- **Vercel**: Frontend deployment
- **Netlify**: Alternative frontend deployment
- **Railway**: Backend deployment
- **Docker**: Container builds and pushes

### 3. Security (`security.yml`)
- **NPM Audit**: Dependency vulnerability scanning
- **CodeQL**: Static code analysis
- **Trivy**: Container vulnerability scanning
- **Dependency Review**: Pull request security checks

### 4. Automated Updates (`dependabot.yml`)
- Weekly dependency updates for npm packages
- GitHub Actions version updates
- Grouped updates for related packages

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/trading_app
JWT_SECRET=your_jwt_secret
API_KEY=your_api_key
```

### Frontend Environment
Create `.env.local` in frontend directory:
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Trading App
```

## Deployment Setup

### GitHub Secrets Required

For deployment workflows, add these secrets in your GitHub repository:

#### Vercel Deployment
```
VERCEL_TOKEN=your_vercel_token
```

#### Netlify Deployment
```
NETLIFY_AUTH_TOKEN=your_netlify_token
NETLIFY_SITE_ID=your_site_id
```

#### Railway Deployment
```
RAILWAY_TOKEN=your_railway_token
```

#### Docker Hub
```
DOCKER_USERNAME=your_docker_username
DOCKER_PASSWORD=your_docker_password
```

## Docker Support

### Build Images

```bash
# Backend
docker build -f docker/backend.Dockerfile -t trading-backend .

# Frontend
docker build -f docker/frontend.Dockerfile -t trading-frontend .
```

### Docker Compose

```bash
docker-compose up -d
```

## Testing

### Backend Tests
```bash
cd backend
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # With coverage report
```

### Frontend Tests
```bash
cd frontend
npm test              # Unit tests
npm run test:e2e      # End-to-end tests
```

### Playwright Tests
```bash
cd frontend
npx playwright install    # Install browsers
npm run test:e2e         # Run tests
npx playwright show-report # View test results
```

## Code Quality

### Linting
```bash
cd frontend
npm run lint
```

### Type Checking (if using TypeScript)
```bash
cd frontend
npm run type-check
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## CI/CD Workflow

### Automatic Checks
- ✅ Code linting
- ✅ Unit tests
- ✅ Integration tests
- ✅ Security scanning
- ✅ Dependency updates

### Deployment Triggers
- Automatic deployment on `main`/`master` branch pushes
- Manual deployment available via workflow dispatch

## Security

This project implements several security measures:
- Dependency vulnerability scanning
- Static code analysis with CodeQL
- Container security scanning with Trivy
- Automated dependency updates
- Security policy enforcement

## License

ISC License - see LICENSE file for details.
