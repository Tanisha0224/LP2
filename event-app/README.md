# Event App

A simple event management application built with Node.js, Express, and MongoDB.

## Features

- Manage events and participants
- View events and participants on a web interface
- Display participant list table for selected events

## Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables: Copy `.env.example` to `.env` and fill in your values
4. Seed the database with sample data: `node seed.js`
5. Start the server: `npm start`

## Usage

- Access the app at `http://localhost:3000`
- Select an event from the dropdown to view its participants in a table

## API Endpoints

- GET /api/events - Get all events
- GET /api/participants - Get all participants
- GET /api/events/:eventId/participants - Get participants for a specific event

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- HTML/CSS/JavaScript
