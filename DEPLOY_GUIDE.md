# ☁️ How to Host Your Backend for Free (24/7 Access)

Follow these steps to move your database from your laptop to the cloud.

### Step 1: Sign up for Free Hosting
1. Go to **[InfinityFree.net](https://www.infinityfree.net/)** (or 000webhost.com).
2. Sign up for a free account.
3. Create a **New Account** (Domain Name).
   - Choose a free subdomain (e.g., `resq-app.infinityfreeapp.com`).
   - Note down your **Label** (Username) and **Password**.

### Step 2: Create the Database
1. In the InfinityFree Control Panel, click **"MySQL Databases"**.
2. Create a new database named `resq`.
3. **IMPORTANT:** You will see a section called "MySQL Details". **Copy these down:**
   - **MySQL Host Name** (e.g., `sql300.infinityfree.com`)
   - **MySQL User Name** (e.g., `if0_354321`)
   - **MySQL Password** (Your hosting password)
   - **MySQL Database Name** (e.g., `if0_354321_resq`)

### Step 3: Import the Tables
1. In the Control Panel, click **"phpMyAdmin"**.
2. Click "Connect Now" next to your database.
3. Click the **"Import"** tab at the top.
4. Click "Choose File" and select `production_backend/database.sql` from this project.
5. Click **"Go"** at the bottom.

### Step 4: Configure Your Files
1. Open the file `production_backend/db.php` in your code editor.
2. Edit the **TODO** section with the details you copied in Step 2:
   ```php
   $host = 'sql300.infinityfree.com';  // Your MySQL Host Name
   $db   = 'if0_354321_resq';          // Your MySQL Database Name
   $user = 'if0_354321';               // Your MySQL User Name
   $pass = 'YourPassword';             // Your Hosting Password
   ```
3. Save the file.

### Step 5: Upload Files
1. In the InfinityFree Control Panel, click **"Online File Manager"**.
2. Go inside the **`htdocs`** folder.
3. Delete any existing files (like `index2.html`).
4. Upload **ALL FILES** from your `production_backend` folder here.
   - `db.php`, `cors.php`, `create_request.php`, etc.

### Step 6: Connect Your App
1. You now have a live website URL! (e.g., `http://resq-app.infinityfreeapp.com`).
2. Go back to your project code.
3. Open `.env`.
4. Update the URL:
   ```
   VITE_API_URL=http://resq-app.infinityfreeapp.com
   ```
5. Run `yarn run dev` (or deploy your frontend to Netlify).

**Success!** Now anyone can use your app 24/7 without your laptop being on.
