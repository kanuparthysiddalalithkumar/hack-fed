# LocalStorage Backend

This application now uses **localStorage** instead of MongoDB/API for data persistence.

## How It Works

All data is stored in the browser's localStorage:
- Users
- Donation Items
- Requests
- Drives
- Success Stories

## Default Data

The app is pre-populated with sample Indian data on first load.

## Data Persistence

- Data persists across browser sessions
- Clearing browser data will reset to defaults
- Each browser/device has its own data

## No Backend Required

Simply run:
```bash
npm run dev
```

The app works entirely client-side!

## Storage Keys

- `donation_users`
- `donation_items`
- `donation_requests`
- `donation_drives`
- `donation_success_stories`
