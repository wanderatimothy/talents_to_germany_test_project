# Salary Review App

This project consists of a Laravel API and a Next.js frontend application.

## Prerequisites

- PHP >= 8.1
- Composer
- Node.js
- npm
- MySQL

## Setup Instructions

### API (Laravel)

1.  **Navigate to the `salary-api` directory:**
    ```bash
    cd salary-api
    ```

2.  **Install PHP dependencies:**
    ```bash
    composer install
    ```

3.  **Create a copy of the `.env.example` file and name it `.env`:**
    ```bash
    cp .env.example .env
    ```

4.  **Generate an application key:**
    ```bash
    php artisan key:generate
    ```

5.  **Configure your database credentials in the `.env` file.**

6.  **Run the database migrations and seed the database:**
    ```bash
    php artisan migrate --seed
    ```

7.  **Start the development server:**
    ```bash
    php artisan serve
    ```

### Frontend (Next.js)

1.  **Navigate to the `salary-review-app` directory:**
    ```bash
    cd salary-review-app
    ```

2.  **Install Node.js dependencies:**
    ```bash
    npm install
    ```

3.  **Create a copy of the `.env.local.example` file and name it `.env.local`:**
    ```bash
    cp .env.local.example .env.local
    ```

4.  **Update the `NEXT_PUBLIC_API_BASE_URL` in the `.env.local` file to point to your Laravel API.**

5.  **Start the development server:**
    ```bash
    npm run dev
    ```

## Running Tests

### API (Laravel)

```bash
cd salary-api
./vendor/bin/phpunit
```

### Frontend (Next.js)

```bash
cd salary-review-app
npm test