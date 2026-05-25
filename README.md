# 🚀 Go-Back-N Protocol Simulator

A modern, interactive, and beginner-friendly **Go-Back-N ARQ Protocol Simulator** built using **HTML, CSS, and JavaScript** with a clean **light-themed UI**, smooth animations, and an integrated **Monaco Code Editor** for coding enthusiasts.

This simulator helps users understand how the **Go-Back-N Automatic Repeat Request (ARQ)** protocol works through **real-time visualization**, **packet transmission animation**, **ACK handling**, and **timeout-based retransmission**.

---

## ✨ Features

### 🎯 Protocol Simulation
✅ Real-time **Go-Back-N ARQ Protocol** simulation  
✅ **Sliding Window Visualization**  
✅ **Sender & Receiver Window Display**  
✅ **Timeout-based Retransmission Logic**  
✅ **Packet Loss Simulation**  
✅ **Automatic Go-Back-N Recovery**

---

### 🎨 Modern UI/UX
🌞 **Light Theme Only**  
🎨 Custom Color Palette:

- 🟡 `#FFEA6C`
- 🌼 `#FFFBA7`
- 💖 `#FF61F8`

📱 Fully **Responsive Design**  
💎 Clean and minimal interface  
⚡ Smooth packet animations

---

### 🧠 For Coders & Non-Coders
#### 👨‍💻 Coding Mode
Includes an integrated **Monaco Code Editor** (VS Code-like editor) where users can configure simulations through custom scripts.

Example:

```javascript
simulateConfig({
    windowSize: 4,
    totalFrames: 8,
    timeout: 3000,
    packetLoss: 20
});
