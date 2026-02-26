# Mobile Calculator 📱

A simple and functional calculator application developed with **React Native** and **Expo**. The project allows performing basic mathematical operations through an intuitive and validated interface.

## 🚀 Features

* **Numeric Input**: Allows entering two values for calculation via text fields.
* **Operation Selection**: Selection menu (*Picker*) to choose between the four basic arithmetic operations: Addition (+), Subtraction (-), Multiplication (*), and Division (/).
* **Data Validation**: 
    * Checks if fields are filled with valid numbers before processing.
    * Decimal handling: Automatically replaces commas with dots to ensure numerical compatibility.
    * **Division by Zero Protection**: Displays a warning alert if the user attempts to divide any number by zero.
* **Responsive Interface**: Centralized styling with immediate visual feedback of the result.

## 🛠️ Technologies Used

* **React Native** (v0.83.2): Framework for mobile development.
* **Expo** (v55.0.2): Platform to facilitate the development and testing of React Native apps.
* **TypeScript**: Adds static typing to the code for better security (e.g., `Operacao` type).
* **React Native Picker** (v2.11.4): Item selection component.

## 📦 How to Install and Run

### Prerequisites
* Node.js installed.
* Expo Go installed on your mobile device or a configured emulator.

### Step by Step
1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/calculator_mobile.git]
    ```

2.  **Navigate to the project folder:**
    ```bash
    cd calculator_mobile
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Start the development server:**
    ```bash
    npm start
    ```

5.  **Execution:**
    * **Android**: Press `a` in the terminal or use Expo Go.
    * **iOS**: Press `i` in the terminal or use Expo Go.
    * **Web**: Press `w` in the terminal to open in the browser.
