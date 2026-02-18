# Budget Tracking Application - Technical Design Document

## 1. Executive Summary

This document outlines the technical architecture for a comprehensive budget tracking application. The system is designed to provide users with a robust platform for managing personal finances, tracking income and expenses across multiple accounts (Bank, Mobile Money), and visualizing financial health through interactive dashboards.

## 2. Technology Stack

### 2.1 Core Components
*   **Frontend Framework**: React (via Vite) - chosen for performance and rapid development.
*   **Backend Runtime**: Node.js - flexible and scalable event-driven environment.
*   **API Framework**: Express.js - standard, minimalist web framework for Node.js.
*   **Database**: PostgreSQL - robust, ACID-compliant relational database ideal for financial records.
*   **ORM**: Prisma - for type-safe database access and schema management.
*   **Language**: TypeScript - ensuring type safety across the full stack.

### 2.2 Visualization & UI
*   **Charts**: Recharts - composable charting library for React.
*   **Styling**: Tailwind CSS - utility-first CSS framework for custom designs.
*   **Icons**: Lucide React.

### 2.3 DevOps & Security
*   **Containerization**: Docker & Docker Compose.
*   **Authentication**: JWT (JSON Web Tokens) with HttpOnly cookies.
*   **Password Hashing**: bcrypt.
*   **Validation**: Zod (for schema validation).

## 3. Database Schema Design

Based on the requirements and the provided image, the schema will support multiple account types (Bank, Mobile Money like Airtel/Safaricom) and transaction tracking.

### 3.1 Entities

#### **User**
*   `id`: UUID (Primary Key)
*   `email`: String (Unique)
*   `passwordHash`: String
*   `createdAt`: DateTime

#### **Account**
*   `id`: UUID (Primary Key)
*   `userId`: UUID (Foreign Key)
*   `name`: String (e.g., "Bank", "Airtel", "Safaricom")
*   `type`: String (e.g., "BANK", "MOBILE_MONEY", "CASH")
*   `balance`: Decimal (Calculated or cached)

#### **Transaction**
*   `id`: UUID (Primary Key)
*   `accountId`: UUID (Foreign Key)
*   `date`: DateTime
*   `amount`: Decimal
*   `type`: Enum (INCOMING, OUTGOING)
*   `description`: String? (Optional, e.g., "Salary", "Rent")
*   `categoryId`: UUID? (Foreign Key)
*   `createdAt`: DateTime

#### **Category**
*   `id`: UUID (Primary Key)
*   `name`: String
*   `type`: Enum (INCOME, EXPENSE)

## 4. API Specification (RESTful)

### 4.1 Endpoints
*   `POST /api/auth/register` - Create new user.
*   `POST /api/auth/login` - Authenticate user.
*   `GET /api/accounts` - List all accounts with balances.
*   `POST /api/accounts` - Create a new account.
*   `GET /api/transactions` - Get transactions (filterable by date, account).
*   `POST /api/transactions` - Record a new transaction.
*   `GET /api/reports/dashboard` - Aggregated data for charts (Income vs Expense, Spending by Category).

## 5. Visualization Requirements

### 5.1 Charts
1.  **Monthly Spending Trend**: Bar Chart showing expenses per day/week.
2.  **Income vs Outcome**: Stacked Bar or Line Chart comparing cash flow.
3.  **Budget Allocation**: Pie/Donut chart showing expense distribution by category.

## 6. Security Considerations
*   **Data Encryption**: All sensitive data encrypted at rest (DB level) and in transit (HTTPS).
*   **Input Sanitization**: All API inputs validated using Zod schemas to prevent injection attacks.
*   **Access Control**: Middleware to verify JWT and ensure users accessing resources own them.

## 7. Deployment Strategy
*   **Docker**: Multi-stage builds for frontend and backend to minimize image size.
*   **Docker Compose**: Orchestrates the App, API, and Database services.
*   **Environment Variables**: Managed via `.env` files (not committed to version control).
