# How to Publish ResQ Alert

## 1. Deploying the Frontend (The App)
This allows anyone to open the app in their browser.

1.  **Build the Project**:
    ```bash
    yarn build
    ```
    This creates a `dist` folder.

2.  **Upload to Netlify**:
    - Go to [Netlify Drop](https://app.netlify.com/drop).
    - Drag and drop the `dist` folder onto the page.
    - **Done!** You will get a link like `https://resq-alert-123.netlify.app`.

## 2. The Backend Situation

### ⚠️ Important Note
Because you are using **WampServer** (which is on your laptop), the published Netlify link **cannot talk to your database** by default.

### How the App Handles This
I have added a **Smart Demo Mode**.
- When you share the Netlify link with friends, the app will try to connect to your laptop.
- If it fails (which it will), it **automatically switches to Demo Mode**.
- **What works in Demo Mode?**
  - Users can click "Citizen" -> "SOS".
  - They can enter their name.
  - They see the "Searching for Ambulance" animation.
  - After 4 seconds, it *simulates* a driver accepting the request.
- **What doesn't work?**
  - The data is NOT saved to your laptop.
  - Real drivers won't see the request.

### How to Make it Real (Advanced)
To make the database work for everyone:
1.  **Option A (Recommended)**: Switch to a Cloud Database like **Supabase** (I can help with this).
2.  **Option B (PHP Hosting)**: Upload the contents of the `backend` folder to a free PHP hosting site (like 000webhost) and update the API URL in the app.
