# 📝 Add To List App

A modern, responsive React application built with **Vite** and **React 19** that lets users dynamically manage an item list with real-time UI updates, empty state handling, and item removal features.

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge&logo=vercel)](https://add-to-list-psi.vercel.app/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0-purple?style=for-the-badge&logo=vite)](https://vitejs.dev/)

---

## 🚀 Live Demo

Check out the deployed application:  
🔗 **[https://add-to-list-psi.vercel.app/](https://add-to-list-psi.vercel.app/)**

---

## ✨ Features

- ➕ **Add Items**: Input items using the text field (`name="item"`) and click "Add" or press `Enter`.
- 🗑️ **Remove Items**: Delete individual items from the list with a single click.
- 💬 **Empty State Feedback**: Displays `"No items yet. Add your first one!"` when no items are present.
- 🎨 **Modern Design**: Clean card-style UI with responsive layout and subtle micro-interactions.
- 🧪 **E2E Tested**: Built to fulfill automated Cypress end-to-end testing criteria.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Vanilla CSS3
- **Testing**: Cypress (End-to-End Test Ready)
- **Deployment**: Vercel

---

## 💻 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Ajay913954/Add-to-list.git
   cd Add-to-list
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. Build for production:
   ```bash
   npm run build
   ```

---

## 🧪 Cypress End-to-End Test Suite

The app passes the following E2E Cypress test suite:

```javascript
describe("Add To List App", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173");
  });

  it("should render Title, input and button in UI", () => {
    cy.contains("Add Items to List").should("be.visible");
    cy.get("input[name='item']").should("exist");
    cy.get("button").contains("Add").should("exist");
  });

  it("should add item to list successfully", () => {
    cy.get("input[name='item']").type("Crio");
    cy.get("button").click();
    cy.contains("Crio").should("be.visible");
    cy.contains("Remove").should("be.visible");
  });
});
```

---

## 📄 License

Distributed under the MIT License.
