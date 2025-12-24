# 🎨 RGB Controller – Control RGB Devices over Wi-Fi

**RGB Controller** is a mobile application built with **Expo (React Native)** that enables you to control an external RGB device (such as an LED strip) over Wi-Fi. The app sends the RGB values of the user-selected color to an **ESP32** microcontroller using its local IP address.

---

## 📱 Features

- 🎨 Intuitive color picker for selecting any color  
- 📡 Sends RGB values (R, G, B) to the ESP32 over Wi-Fi  
- 🌐 Supports entering the microcontroller’s IP address  
- 🧪 Simple and clean user interface  

---

## 🛠 Requirements

### To run the app

- **[Expo Go](https://expo.dev/client)** installed on your mobile device  
- An **ESP32** microcontroller connected to the **same local Wi-Fi network** as your mobile device  

### For development

- [Node.js](https://nodejs.org/) (v18+ recommended)  
- [Expo CLI](https://docs.expo.dev/get-started/installation/)  
  ```bash
  npm install -g @expo/cli
  ```
- A code editor (e.g., VS Code)

---

## 📦 Installation and Launch

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/rgb-controller.git
   cd rgb-controller
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the app with Expo Dev Server:**
   ```bash
   npx expo start
   ```

4. **Scan the QR code** shown in the terminal using the **Expo Go** app on your device.

> 💡 Make sure both your device and the ESP32 are connected to the **same Wi-Fi network**.

---

## 📦 Building the App

1. **Install EAS CLI:**
    ```bash
    npm install -g eas-cli
    ```

2. **Start a build:**
    ```bash
    eas build --platform android --profile development
    ```

> ⚠️ **This project is unmaintained, contains poor-quality code, and is not intended for real-world use. I do not recommend working with it.**

# 🎨 RGB Controller – Управление RGB-устройством через Wi-Fi

**RGB Controller** — это мобильное приложение, разработанное с использованием **Expo (React Native)**, которое позволяет управлять внешним RGB-устройством (например, светодиодной лентой) через Wi-Fi. Приложение отправляет RGB-значения выбранного пользователем цвета на микроконтроллер **ESP32** по его локальному IP-адресу.

---

## 📱 Возможности

- 🎨 Выбор цвета с помощью интуитивного цветового селектора
- 📡 Отправка RGB-значений (R, G, B) на ESP32 по Wi-Fi
- 🌐 Поддержка ввода SSID-адреса микроконтроллера
- 🧪 Простой и понятный интерфейс

---

## 🛠 Требования

### Для запуска приложения

- Установленное приложение **[Expo Go](https://expo.dev/client)**
- Микроконтроллер **ESP32**, подключенный к той **же локальной сети Wi-Fi**, что и ваше мобильное устройство

### Для разработки

- [Node.js](https://nodejs.org/) (v18+ рекомендуется)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)  
  ```bash
  npm install -g @expo/cli
  ```
- Редактор кода (например, VS Code)

---

## 📦 Установка и запуск

1. **Клонируйте репозиторий:**
   ```bash
   git clone https://github.com/ваш-юзернейм/rgb-controller.git
   cd rgb-controller
   ```
   

3. **Установите зависимости:**
   ```bash
   npm install
   # или
   yarn install
   ```

4. **Запустите приложение в Expo Dev Server:**
   ```bash
   npx expo start
   ```

5. **Отсканируйте QR-код** в терминале с помощью приложения **Expo Go** на вашем устройстве.

> 💡 Убедитесь, что ваше устройство и ESP32 подключены к **одной и той же Wi-Fi сети**.

---

## Сборка

1. **Установите EAS CLI:**
    ```bash
    npm install -g eas-cli
    ```

2. **Запустите сборку:**
    ```bash
    eas build --platform android --profile development
    ```

`⚠️ Проект не поддерживается, содержит плохой код и не хочет жить. Я не рекомендую с ним связываться`