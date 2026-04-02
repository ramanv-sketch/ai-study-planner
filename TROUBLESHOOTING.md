# AI Study Planner - Troubleshooting Guide

## What's the Problem?

Please tell me what you see when you try to run it:

### Option 1: You double-clicked start-server.bat
**What happened?**
- [ ] Nothing happened (no window opened)
- [ ] Window opened then immediately closed
- [ ] Window opened with error message
- [ ] Window is open but stuck/not moving
- [ ] Window shows error about Node.js

### Option 2: You tried opening http://localhost:5000
**What happened?**
- [ ] "This site can't be reached"
- [ ] "Connection refused"
- [ ] White/blank page
- [ ] Other error: _______________

---

## Quick Fixes to Try:

### Fix 1: Check if Node.js is Installed
1. Press **Windows Key + R**
2. Type: `cmd`
3. Press Enter
4. Type: `node --version`
5. Press Enter

**If you see a version number** (like v18.0.0): ✅ Node.js is installed
**If you see error**: ❌ You need to install Node.js

**Install Node.js:**
1. Go to: https://nodejs.org/
2. Download the **LTS** version (big green button)
3. Run the installer
4. Restart your computer
5. Try again

---

### Fix 2: Run Diagnostic
1. Go to your project folder
2. Double-click: **diagnose.bat**
3. Read what it says
4. Follow the suggestions

---

### Fix 3: Manual Server Start
Let's start the server step-by-step:

1. Press **Windows Key + R**
2. Type: `cmd`
3. Press Enter
4. Copy and paste this command (press Enter after each line):

```
cd C:\Users\raman\OneDrive\Desktop\cpp\ai-study-planner\backend
```

Then:
```
npm install
```
(This might take 1-2 minutes the first time)

Then:
```
node server.js
```

**What should happen:**
- You should see messages like:
  - "Data loaded from disk" or "Starting with fresh data"
  - "Server running on port 5000"

**If you see these messages:** ✅ Server is running!
Now open browser to: http://localhost:5000

---

### Fix 4: Check Firewall
Windows might be blocking the server:
1. When you start the server, watch for a Windows Security Alert popup
2. If you see it, click **"Allow access"**
3. Try again

---

### Fix 5: Use Different Port
If port 5000 is taken:

1. Open this file in Notepad:
   `C:\Users\raman\OneDrive\Desktop\cpp\ai-study-planner\backend\server.js`

2. Look for line 7:
   ```
   const PORT = process.env.PORT || 5000;
   ```

3. Change to:
   ```
   const PORT = process.env.PORT || 3000;
   ```

4. Save the file
5. Start server again
6. Open browser to: http://localhost:3000

---

## Common Error Messages:

### "Node.js is not installed"
→ Install Node.js from https://nodejs.org/

### "npm is not recognized"
→ Restart computer after installing Node.js

### "Cannot find module 'express'"
→ Run `npm install` in the backend folder

### "Port 5000 is already in use"
→ Something else is using port 5000
→ Close other programs or use different port (see Fix 5)

### "Permission denied"
→ Right-click start-server.bat
→ Choose "Run as administrator"

---

## Step-by-Step Debug Process:

**Step 1:** Open Command Prompt
- Windows Key + R
- Type: cmd
- Press Enter

**Step 2:** Navigate to backend folder
```
cd C:\Users\raman\OneDrive\Desktop\cpp\ai-study-planner\backend
```

**Step 3:** Check Node.js
```
node --version
```
Should show: v14.0.0 or higher

**Step 4:** Install dependencies
```
npm install
```
Wait for it to finish (shows "added X packages")

**Step 5:** Start server
```
node server.js
```
Should show: "Server running on port 5000"

**Step 6:** Open browser
Type in address bar: `localhost:5000`

---

## Still Not Working?

**Take a screenshot of:**
1. The command prompt window (showing any errors)
2. The browser error message

**And tell me:**
1. What command did you run?
2. What error message do you see?
3. Did Node.js install successfully?

---

## Quick Test - Is Server Running?

Open Command Prompt and type:
```
netstat -ano | findstr ":5000"
```

**If you see output:** Server is running on port 5000
**If nothing appears:** Server is not running

---

## Working Alternative:

If the .bat file doesn't work, always use Command Prompt:

1. Open Command Prompt (cmd)
2. Run these 3 commands:
```
cd C:\Users\raman\OneDrive\Desktop\cpp\ai-study-planner\backend
npm install
node server.js
```
3. Keep that window open
4. Open browser to: localhost:5000

This method always works if Node.js is installed!
