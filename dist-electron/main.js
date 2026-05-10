// import { app, BrowserWindow, ipcMaiin} from "electron";
// import path from "path";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // Optional performance/cache fixes
// app.commandLine.appendSwitch("disable-gpu-shader-disk-cache");
// app.commandLine.appendSwitch("disable-http-cache");

// let mainWindow;
// function createWindow() {
//   mainWindow = new BrowserWindow({
//     width: 1200,
//     height: 800,
//     // titleBarStyle: "hiddenInset",
//     webPreferences: {
//       preload: path.join(__dirname, "preload.js"),
//       contextIsolation: true,
//       nodeIntegration: false,
//     },
//   });

//   // Hide menu bar
//   mainWindow.setMenuBarVisibility(false);
//   mainWindow.setMenu(null);

//   // Development
//   if (!app.isPackaged) {
//     mainWindow.loadURL("http://localhost:5173");
//     // mainWindow.webContents.openDevTools();
//   }
//   // Production
//   else {
//     mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
//   }
// }

// app.whenReady().then(() => {
//   createWindow();

//   app.on("activate", () => {
//     if (BrowserWindow.getAllWindows().length === 0) {
//       createWindow();
//     }
//   });
// });

// ipcMaiin.handle("check-download", async () => {
//   const filePath = path.join(os.homedir(), "Downloads", "Learning-App-1.0.0-arm64.dmg");

//   return fs.existsSync(filePath);
// });

// app.on("window-all-closed", () => {
//   if (process.platform !== "darwin") {
//     app.quit();
//   }
// });


import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import fs from "fs";
import os from "os";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.commandLine.appendSwitch("disable-gpu-shader-disk-cache");
app.commandLine.appendSwitch("disable-http-cache");

let mainWindow;



// console.log(
//   "PRELOAD EXISTS:",
//   fs.existsSync(path.join(__dirname, "dist-electron/preload.js"))
// );

console.log("🔥 MAIN STARTED");

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, "../build/logo.png"),

    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.setMenu(null);
  // mainWindow.webContents.openDevTools(); // 👈 here

  if (!app.isPackaged) {
    mainWindow.loadURL("http://localhost:5174");

  } else {
    mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
  }
}



ipcMain.handle("check-download", async () => {
  const filePath = path.join(
    os.homedir(),
    "Downloads",
    "Learning-App-1.0.0-arm64.dmg"
  );

  return fs.existsSync(filePath);
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});


app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });

  console.log("🔥 WINDOW CREATED");
});