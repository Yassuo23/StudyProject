const {contextBridge, ipcRenderer} = require("electron");

contextBridge.exposeInMainWorld("api", {

    login: (data) => ipcRenderer.invoke('verify', data),

    SendData: (userData) => ipcRenderer.invoke('registration', userData)

})