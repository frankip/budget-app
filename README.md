# Budget Tracking Application

A comprehensive full-stack budget tracking application built with React, Node.js, Express, PostgreSQL, and Prisma. Track your income and expenses across multiple accounts (Bank, Mobile Money, etc.) with beautiful visualizations and insights.

## 🚀 Features

- **Multi-Account Support**: Track finances across Bank, Mobile Money (Airtel, Safaricom), Cash, and other account types
- **Transaction Management**: Record income and expenses with categories, descriptions, and dates
- **Dashboard Analytics**: View total balance, monthly income/expenses, and spending trends
- **Data Visualization**: Interactive charts showing expense trends and budget allocation
- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **RESTful API**: Well-structured backend with Express.js
- **Docker Support**: Fully containerized application for easy deployment
- **Type Safety**: Full TypeScript implementation across frontend and backend

## 📋 Prerequisites

- Node.js 20+
- Docker and Docker Compose
- PostgreSQL (if running locally without Docker)

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 with Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router DOM

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT + bcrypt
- **Validation**: Zod
- **Language**: TypeScript

## 📦 Installation

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   cd /home/franck/projects-1/projects/VibeCodingProjects/budget-app
   ```

2. **Set up environment variables**
   ```bash
   # Server environment
   cp server/.env.example server/.env
   # Edit server/.env with your configuration
   ```

3. **Start the application**
   ```bash
   docker compose up -d
   ```

4. **Run database migrations**
   ```bash
   docker compose exec server npx prisma migrate deploy
   ```

5. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - Database: localhost:5432

### Local Development

#### Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Start PostgreSQL** (if not using Docker)
   ```bash
   docker compose up -d postgres
   ```

5. **Run database migrations**
   ```bash
   npx prisma migrate dev
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

#### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

## 🗄️ Database Schema

### User
- id (UUID)
- email (unique)
- password (hashed)
- name (optional)

### Account
- id (UUID)
- userId (FK)
- name (e.g., "Bank", "Airtel", "Safaricom")
- type (BANK | MOBILE_MONEY | CASH | OTHER)
- balance (calculated)

### Transaction
- id (UUID)
- accountId (FK)
- amount
- type (INCOME | EXPENSE)
- date
- category (optional)
- description (optional)
- recipient (optional)
- cost (optional - for fees)

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Accounts
- `GET /api/accounts` - Get all user accounts
- `POST /api/accounts` - Create new account
- `GET /api/accounts/:id` - Get account details with transactions

### Transactions
- `GET /api/transactions` - Get transactions (with filters)
- `POST /api/transactions` - Create new transaction
- `GET /api/transactions/stats/dashboard` - Get dashboard statistics

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Input validation with Zod
- SQL injection protection via Prisma ORM
- CORS configuration
- Environment variable management

## 🚢 Deployment

### Production Build

#### Backend
```bash
cd server
npm run build
npm start
```

#### Frontend
```bash
cd client
npm run build
# Serve the dist folder with nginx or any static file server
```

### Docker Deployment
```bash
docker compose -f docker-compose.yml up -d
```

## 📊 Environment Variables

### Server (.env)
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/budget_db"
PORT=5000
JWT_SECRET="your-super-secret-jwt-key"
```

### Client (.env)
```env
VITE_API_URL="http://localhost:5000/api"
```

## 🧪 Testing

```bash
# Backend tests
cd server
npm test

# Frontend tests
cd client
npm test
```

## 📝 License

ISC

## 👨‍💻 Author

Built with ❤️ for personal finance management

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support, email your-email@example.com or open an issue in the repository.
