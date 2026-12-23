# Malik Motor Insurance — MERN Stack Website

A full-stack MERN (MongoDB, Express, React, Node.js) website for **Malik Motor Insurance**, configured for one-click deployment on **Vercel**.

## Features
- **Services & Document Checklists:** Interactive cards and modal checklists for Motor Insurance, Vehicle Ownership Change, New Registration, Bike Transfer, Permit, Biometric Verification, and Online Tax.
- **WhatsApp Integration:** Floating WhatsApp button, service-specific WhatsApp messages, and direct WhatsApp form forwarding.
- **Two Owners Section:** Dedicated leadership profile cards with photos, roles, and direct contact numbers.
- **MongoDB Inquiry Form + Admin Portal (`/admin`):** Saves customer requests in MongoDB and lets owners manage inquiry status (`Pending`, `In Progress`, `Completed`).

## Customizing Owners, Photos & WhatsApp Number
1. Open `client/src/data/businessData.js` to update:
   - `BUSINESS_INFO.whatsappNumber` (format: `923001234567`, without `+` or spaces)
   - `BUSINESS_INFO.phoneDisplay`, `email`, `address`, `workingHours`
   - `OWNERS` names, roles, bios, and phone numbers
   - `SERVICES` required documents checklists
2. Place the two owners' photos in `client/public/images/` named:
   - `owner-1.jpg`
   - `owner-2.jpg`

## Running Locally
1. Copy `.env.example` to `.env` and fill in your `MONGO_URI` and `ADMIN_KEY`.
2. Run both backend and frontend:
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000/api/health`

## Deploying to Vercel
1. Push this repository to GitHub (or deploy directly using Vercel CLI: `npx vercel`).
2. In your Vercel project settings, add Environment Variables:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `ADMIN_KEY` = your chosen admin password for `/admin`
3. Deploy — `vercel.json` automatically builds `client/dist` and routes `/api/*` to the Express serverless function (`api/index.js`).
