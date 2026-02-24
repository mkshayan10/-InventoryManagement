# Inventory Management App

A full-stack MERN application for managing product inventory with user authentication.

## Features
- **User Authentication**: Secure Sign Up and Log In with JWT.
- **Protected Routes**: Only logged-in users can access the dashboard.
- **Product Management (CRUD)**:
    - **Add Product**: Create new inventory items.
    - **View Product List**: Tabular view of all products.
    - **Edit Product**: Update product details.
    - **Delete Product**: Remove items from inventory.
- **Search/Filter**: Easily find products by name or description.
- **Responsive Design**: Built with Tailwind CSS for a premium look and feel.

## Tech Stack
- **Frontend**: Vite, React, Tailwind CSS, Lucide-React, Axios.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, BcryptJS.

## Getting Started

### Prerequisites
- Node.js installed.
- MongoDB running locally (default: `mongodb://localhost:27017/inventory_db`).

### Running the Application
From the root directory, you can start both the server and client with one command:

1.  **Start All**: `npm run dev`
    - Backend: `http://localhost:5000`
    - Frontend: `http://localhost:5173`

2.  **Individual Commands**:
    - `npm run server`: Start only the backend.
    - `npm run client`: Start only the frontend.

## Folder Structure
- `server/`: Express backend.
- `client/`: React frontend (Vite).
