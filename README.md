# M-Pesa Code Extractor 🦁⚡

A lightweight, visually polished Expo application designed to quickly extract transaction codes from M-Pesa SMS messages.

## Features

- **Instant Extraction**: Simply paste your full M-Pesa message and hit "Extract Now".
- **One-Tap Copy**: Quickly copy the extracted code to your clipboard for use in other apps.
- **Modern UI**: Clean, dark-themed interface with smooth animations and haptic feedback.
- **Cross-Platform**: Built with Expo, supporting Android and iOS.

## How it Works

The app uses a specific extraction rule: it identifies the transaction code as the first block of uppercase letters and numbers at the beginning of the message (e.g., `RG12345678`).

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [Expo Go](https://expo.dev/go) app on your mobile device (for testing)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd mpesa-code-extractor
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the project:
   ```bash
   npm start
   ```

4. Scan the QR code with your Expo Go app to view the project on your device.

## Tech Stack

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Haptics**: [Expo Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/)
- **Clipboard**: [Expo Clipboard](https://docs.expo.dev/versions/latest/sdk/clipboard/)

## Project Structure

- `app/`: Contains the main navigation and screen layouts.
- `src/components/`: Reusable UI components (InputBox, ActionButton, etc.).
- `src/utils/`: Core logic for code extraction.
- `src/styles/`: Theme and styling constants.

---
*Snip! Captured faster than M-Pesa is down.* 🦁⚡
