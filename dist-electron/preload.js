console.log("🔥 PRELOAD ACTIVE");

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  appName: "Electron React Vite",

  isElectron: true,

  sendMessage: (message) => {
    ipcRenderer.send("message", message);
  },

  onMessage: (callback) => {
    ipcRenderer.on("reply", (_, data) => callback(data));
  },

  checkDownload: () => Promise.resolve(true),
});