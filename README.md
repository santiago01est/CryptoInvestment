# 💰 Crypto Investment Dashboard

> Real-time cryptocurrency monitoring system with historical data persistence and trend analysis.

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8-orange.svg)](https://www.mysql.com/)
[![Express](https://img.shields.io/badge/Express-4-lightgrey.svg)](https://expressjs.com/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-blue.svg)](https://tailwindcss.com/)

---

## 📖 Table of Contents

- [Project Context](#-project-context)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Installation](#-installation)
- [Environment Configuration](#-environment-configuration)
- [Running the Application](#-running-the-application)
- [Functional Requirements](#-functional-requirements-rf)
- [Non-Functional Requirements](#-non-functional-requirements-rnf)
- [Database Design](#-database-design)
- [SQL Queries](#-sql-queries)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Development Workflow](#-development-workflow)


---

## 🌐 Project Context

### **Overview**

The **Crypto Investment Dashboard** is a full-stack web application designed for cryptocurrency investors who need real-time market monitoring and historical trend analysis. The system integrates with **CoinMarketCap's API** to fetch live cryptocurrency prices and stores time-series data in a MySQL database for historical analysis.

### **Business Problem**

Cryptocurrency investors face several challenges:
- ❌ **Scattered information** across multiple platforms
- ❌ **No centralized watchlist** for favorite cryptocurrencies
- ❌ **Limited historical data** without expensive subscriptions
- ❌ **Manual refreshing** to check price updates

### **Our Solution**

This dashboard provides:
- ✅ **Centralized monitoring** of multiple cryptocurrencies in one place
- ✅ **Personalized watchlist** to track favorites
- ✅ **Historical price charts** with 24h/7d/30d time ranges
- ✅ **Auto-refresh** every 60 seconds without user interaction
- ✅ **Free tier** using CoinMarketCap's free API plan

### **Target Users**

- 👤 Cryptocurrency investors (retail and semi-professional)
- 📊 Market analysts tracking multiple assets
- 📱 Anyone who wants to monitor crypto prices without ads

---

## ✨ Key Features

### **Core Functionality**

| Feature | Description | Status |
|---------|-------------|--------|
| 🔴 **Real-Time Prices** | Live cryptocurrency prices updated every 60 seconds | ✅ Implemented |
| ⭐ **Watchlist** | Mark favorite cryptocurrencies for quick access | ✅ Implemented |
| 📈 **Historical Charts** | Interactive line charts with 24h, 7d, 30d ranges | ✅ Implemented |
| 🔍 **Search & Add** | Search from 10,000+ cryptocurrencies and add to dashboard | ✅ Implemented |
| 🗑️ **Delete Management** | Remove cryptocurrencies with cascade delete (history + watchlist) | ✅ Implemented |
| 📱 **Responsive Design** | Works seamlessly on mobile, tablet, and desktop | ✅ Implemented |
| 💾 **Data Persistence** | All historical data stored in MySQL with timestamps | ✅ Implemented |
| ⚡ **Performance** | Optimized queries with composite indexes | ✅ Implemented |

### **User Flow Example**
```
1. User opens dashboard → Sees 8 pre-loaded cryptocurrencies
2. User clicks ⭐ on Bitcoin → Added to "My Watchlist" section
3. User clicks "📈 View Chart" → Modal opens with price history
4. User selects "7d" button → Chart updates to show 7-day trend
5. User searches "LINK" → Results appear from CoinMarketCap
6. User clicks "Add" → Chainlink added to dashboard
7. Auto-refresh triggers → All prices update after 60 seconds
```


---

## 🏗️ System Architecture

### **High-Level Architecture**
## 🏗️ System Architecture

| Layer | Technology | Components | Port |
|-------|-----------|------------|------|
| **👤 User Interface** | Browser | User interactions | 5173 |
| ↕️ **HTTP/REST** | JSON over HTTP | Request/Response | - |
| **⚛️ Frontend** | React 18 + TypeScript + Vite | Components, Hooks, Services | 5173 |
| ↕️ **REST API** | JSON | API calls | - |
| **🖥️ Backend** | Node.js + Express + TypeScript | Controllers, Models, Services | 3000 |
| ↕️ **SQL Queries** | MySQL2 Driver | Database operations | - |
| **🗄️ Database** | MySQL 8 | cryptocurrencies, watchlist, price_history | 3306 |
| ↕️ **HTTP Calls** | Axios | External API requests | - |
| **🌍 External API** | CoinMarketCap | Live prices, search | 443 |


### **Design Patterns**

| Pattern | Implementation | Benefit |
|---------|---------------|---------|
| **MVC** | Model-View-Controller separation | Clear responsibility boundaries |
| **Repository** | Data access layer in Models | Database abstraction |
| **Service Layer** | External API calls isolated | Easy to mock and test |
| **Custom Hooks** | useCryptos encapsulates state | Reusable logic |
| **REST API** | Standard HTTP methods | Industry standard, easy to consume |

---

## 🛠️ Tech Stack

### **Backend Technologies**

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 18.17.0 | JavaScript runtime environment |
| **Express** | 4.18.2 | Web framework for REST API |
| **TypeScript** | 5.0.4 | Static typing for JavaScript |
| **MySQL2** | 3.3.0 | MySQL database driver with promises |
| **Axios** | 1.4.0 | HTTP client for external API calls |
| **dotenv** | 16.0.3 | Environment variable management |
| **cors** | 2.8.5 | Cross-Origin Resource Sharing middleware |

### **Frontend Technologies**

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.2.0 | UI library for building components |
| **TypeScript** | 5.0.2 | Type-safe JavaScript |
| **Vite** | 4.3.9 | Fast build tool and dev server |
| **Tailwind CSS** | 3.3.2 | Utility-first CSS framework |
| **Recharts** | 2.6.2 | Charting library for React |
| **Axios** | 1.4.0 | HTTP client for API requests |

### **Database**

| Technology | Version | Purpose |
|------------|---------|---------|
| **MySQL** | 8.0.33 | Relational database for data persistence |

### **External APIs**

| API | Plan | Purpose |
|-----|------|---------|
| **CoinMarketCap** | Free (10K calls/month) | Real-time cryptocurrency data |

---

## 🚀 Getting Started

### **Prerequisites**

Before you begin, ensure you have the following installed:

- ✅ **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- ✅ **MySQL** (v8 or higher) - [Download](https://www.mysql.com/downloads/)
- ✅ **npm** (v9 or higher) - Comes with Node.js
- ✅ **Git** - [Download](https://git-scm.com/)

### **CoinMarketCap API Key**

1. Create a free account at [CoinMarketCap](https://pro.coinmarketcap.com/signup)
2. Navigate to **API Keys** section
3. Copy your API key (Basic plan is free - 10,000 calls/month)

---

## 📥 Installation

### **Step 1: Clone the Repository**

```bash
git clone https://github.com/your-username/crypto-investment-dashboard.git
cd crypto-investment-dashboard
```

### **Step 2: Install Backend Dependencies**
```bash
cd backend
npm install
```

### **Step 3: Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

### **Step 4: Create MySQL Database**
```bash
CREATE DATABASE crypto_investment;
USE crypto_investment;
SOURCE backend/database/schema.sql;
```

### **⚙️ Environment Configuration**
Backend Configuration
### Create backend/.env file:
```bash
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=crypto_investment
DB_PORT=3306

# CoinMarketCap API
COINMARKETCAP_API_KEY=your_api_key_here

# CORS
FRONTEND_URL=http://localhost:5173

```

## Frontend Configuration
### Create frontend/.env file:
```bash
VITE_API_URL=http://localhost:3000/api
```

# ▶️ Running the Application
### Step 1: Start the Backend Server
```bash
cd backend
npm run dev

---Front---
cd frontend
npm run dev
```

# 📋 Functional Requirements (RF)
| ID    | Requirement                 | Description                                             | Status |
| ----- | --------------------------- | ------------------------------------------------------- | ------ |
| RF-01 | Search cryptocurrencies     | Search from CoinMarketCap's database (10,000+ cryptos)  | ✅      |
| RF-02 | Display current price       | Show real-time price with 8 decimal precision           | ✅      |
| RF-03 | Display 24h change          | Show percentage change with color coding (green/red)    | ✅      |
| RF-04 | Display volume & market cap | Show 24h trading volume and total market capitalization | ✅      |
| RF-05 | Create watchlist            | Mark/unmark cryptocurrencies as favorites               | ✅      |
| RF-06 | Persist historical data     | Store price snapshots in MySQL with timestamps          | ✅      |
| RF-07 | Display line charts         | Interactive charts with Recharts library                | ✅      |
| RF-08 | Select time ranges          | Choose between 24h, 7 days, or 30 days of history       | ✅      |
| RF-09 | Auto-refresh                | Automatic price updates every 60 seconds                | ✅      |
| RF-10 | Add/Delete cryptos          | Add new cryptocurrencies or delete existing ones        | ✅      |

# 🔧 Non-Functional Requirements (RNF)
| ID     | Requirement             | Metric                                    | Status |
| ------ | ----------------------- | ----------------------------------------- | ------ |
| RNF-01 | SPA without page reload | Zero full-page reloads during navigation  | ✅      |
| RNF-02 | Responsive design       | Works on screens from 320px to 4K         | ✅      |
| RNF-03 | Real-time updates       | Auto-refresh every 60 seconds             | ✅      |
| RNF-04 | Response time           | API responses < 2 seconds                 | ✅      |
| RNF-05 | Use free API            | CoinMarketCap Free plan (10K calls/month) | ✅      |
| RNF-06 | Version control         | Git with Gitflow strategy                 | ✅      |
| RNF-07 | Clear architecture      | MVC pattern with separation of concerns   | ✅      |
| RNF-08 | Type safety             | TypeScript for both frontend and backend  | ✅      |
| RNF-09 | Error handling          | Graceful error messages for users         | ✅      |
| RNF-10 | Code quality            | ESLint + Prettier configuration           | ✅      |

# 🗄️ Database Design
![alt text](database_diagram.png)

### Index:
```bash
INDEX idx_crypto_time (crypto_id, recorded_at)
```
