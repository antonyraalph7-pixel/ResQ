# 🏠 How to Host ResQ Alert from Your System

Follow these steps to let everyone on your WiFi network use the app.

## Step 1: Find Your IP Address
You need your laptop's Local IP address so other devices can find it.

**On Windows:**
1. Open Command Prompt (`cmd`).
2. Type `ipconfig` and press Enter.
3. Look for **IPv4 Address**. It usually looks like `192.168.1.5` or `192.168.0.10`.

**On Mac/Linux:**
1. Open Terminal.
2. Type `ifconfig | grep "inet " | grep -v 127.0.0.1`.
3. Look for the IP address (e.g., `192.168.1.5`).

---

## Step 2: Update the App Configuration
1. Open the file `.env` in this project.
2. Change the `VITE_API_URL` to use your IP address instead of `localhost`.

**Example:**
If your IP is `192.168.1.10`, your `.env` file should look like this:
```env
VITE_API_URL=http://192.168.1.10/resq-api
```

> **Why?** If you leave it as `localhost`, your friend's phone will try to connect to *itself* instead of your laptop.

---

## Step 3: Configure WampServer (Backend)
By default, WampServer might block connections from other devices.

1. Click the **WampServer icon** in your taskbar.
2. If you see "Put Online", click it. The icon should turn Green.
3. Ensure your firewall allows access to port 80 (Apache).

---

## Step 4: Run the App
1. In your project terminal, run:
   ```bash
   yarn run dev
   ```
2. The terminal will show a **Network URL** (e.g., `http://192.168.1.10:5173/`).

## Step 5: Connect Phones
1. Connect your phone to the **SAME WiFi** as your laptop.
2. Open Chrome/Safari on the phone.
3. Type the **Network URL** from Step 4.
4. The app should load! 
   - Check the status indicator at the bottom right.
   - Click it to see if it's pointing to the correct IP.
