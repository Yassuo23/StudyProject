const { BrowserWindow, app, ipcMain } = require("electron");
const fs = require("fs");
const path = require("path");

const userDataPath = path.join(__dirname, "../../UserData.json");

const loadUserData = () => {
    try {
        const rawData = fs.readFileSync(userDataPath, "utf8");
        const parsedData = JSON.parse(rawData);
        return Array.isArray(parsedData) ? parsedData : [];
    } catch (error) {
        return [];
    }
};

const saveUserData = () => {
    fs.writeFileSync(userDataPath, JSON.stringify(userData, null, 2));
};

let userData = loadUserData();
let loginWindow;

app.whenReady().then(() => {
    loginWindow = new BrowserWindow({
        width: 1000,
        height: 700,
        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        }
    });

    loginWindow.loadFile(path.join(__dirname, "../renderer/login.html"));

    ipcMain.handle("verify", (_event, data) => verification(data));
    ipcMain.handle("registration", (_event, u) => register(u));
});

const register = (u) => {
    const alreadyExists = userData.some(
        (existingUser) =>
            (existingUser.Email || existingUser.UserMail || "").toLowerCase() ===
                (u?.Email || u?.UserMail || "").toLowerCase()
    );

    if (alreadyExists) {
        return { success: false, message: "Este e-mail já está cadastrado." };
    }

    userData.push(u);
    saveUserData();

    return { success: true, message: "Usuário cadastrado com sucesso!" };
};

const verification = (data) => {
    const user = userData.find(
        (u) =>
            (u.Email || u.UserMail) === data?.email &&
            (u.Password || u.password) === data?.password
    );

    if (user) {
        openMainScreen();
        return true;
    }

    return false;
};

const openMainScreen = () => {
    const mainWindow = new BrowserWindow({
        width: 1000,
        height: 700,
        fullscreen: true,
        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        }
    });

    mainWindow.loadFile(path.join(__dirname, "../renderer/index.html"));

    if (loginWindow && !loginWindow.isDestroyed()) {
        loginWindow.close();
    }
};


