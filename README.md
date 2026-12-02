# 🎠 Experiment 05 – Image Carousel in React Using Hooks
**Name:** Iyyappan S <br>
**Register Number:** 212225230108 <br>
📅 **Date:** 02-12-2026

---

## 🎯 AIM

To create an **Image Carousel** using React Hooks (`useState` and `useEffect`) to display multiple images with Previous and Next navigation buttons and automatic image rotation.

## 🛠️ TECHNOLOGIES USED

- ⚛️ React.js
- 🟨 JavaScript (ES6)
- 🎨 CSS3
- 🖥️ Visual Studio Code
- ⚡ Vite

## 📋 ALGORITHM

**Step 1 – Initial Setup:**
- Create a React application.
- Define a list of images to display in the carousel.
- Import the required React Hooks.

**Step 2 – State Management:**
- Use `useState()` to maintain the current image index.
- Initialize `currentIndex` to `0`.

**Step 3 – Navigation Controls:**
- **Next Image:** Increment the current index using modulo (`%`) to return to the first image after the last image.
- **Previous Image:** Decrement the current index and return to the last image when reaching the first image.

**Step 4 – Displaying the Image:**
- Use `currentIndex` to select and display the corresponding image.
- Display navigation buttons and indicator dots.

**Step 5 – Auto-Rotation:**
- Use `setInterval()` to automatically change images every 3 seconds.
- Use `useEffect()` to manage the automatic rotation.
- Use `clearInterval()` to clean up the timer when the component unmounts.

**Step 6 – Execution:**
- Save all files.
- Run the React application using `npm run dev`.
- Test the Previous, Next, and automatic image navigation features.

---

## 💻 PROGRAM

### 1️⃣ App.jsx

```jsx
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  // List of images
  const images = [
    "https://picsum.photos/id/1015/800/400",
    "https://picsum.photos/id/1016/800/400",
    "https://picsum.photos/id/1018/800/400",
    "https://picsum.photos/id/1020/800/400"
  ];

  // State management
  const [currentIndex, setCurrentIndex] = useState(0);

  // Next Image
  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % images.length
    );
  };

  // Previous Image
  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + images.length) % images.length
    );
  };

  // Automatic Image Sliding
  useEffect(() => {
    const interval = setInterval(nextImage, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">

      <h1>🎠 Image Carousel</h1>

      <div className="carousel">

        <button onClick={prevImage} className="prev">
          ❮
        </button>

        <img
          src={images[currentIndex]}
          alt="Carousel"
        />

        <button onClick={nextImage} className="next">
          ❯
        </button>

      </div>

      {/* Navigation Dots */}
      <div className="dots">
        {images.map((image, index) => (
          <span
            key={index}
            className={
              currentIndex === index ? "active" : ""
            }
            onClick={() => setCurrentIndex(index)}
          >
            ●
          </span>
        ))}
      </div>

      {/* Image Counter */}
      <p>
        Image {currentIndex + 1} of {images.length}
      </p>

    </div>
  );
}

export default App;
```

### 2️⃣ App.css

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #667eea, #764ba2);
  min-height: 100vh;
}

.container {
  text-align: center;
  padding: 50px 20px;
}

h1 {
  color: white;
  margin-bottom: 30px;
}

.carousel {
  position: relative;
  max-width: 800px;
  margin: auto;
}

.carousel img {
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
}

button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  padding: 15px;
  font-size: 22px;
  cursor: pointer;
  border-radius: 50%;
}

button:hover {
  background: #764ba2;
}

.prev {
  left: 15px;
}

.next {
  right: 15px;
}

.dots {
  margin-top: 20px;
}

.dots span {
  color: #ccc;
  font-size: 20px;
  margin: 0 7px;
  cursor: pointer;
}

.dots .active {
  color: white;
}

p {
  color: white;
  margin-top: 15px;
  font-size: 18px;
}
```

### 3️⃣ index.css

```css
body {
  margin: 0;
  min-width: 320px;
}
```

---

## ▶️ EXECUTION

**Step 1:** Create the React project.

```bash
npm create vite@latest image-carousel -- --template react
```

**Step 2:** Navigate to the project directory.

```bash
cd image-carousel
```

**Step 3:** Install the dependencies.

```bash
npm install
```

**Step 4:** Start the development server.

```bash
npm run dev
```

**Step 5:** Open the localhost URL displayed in the terminal.

---

## 📸 OUTPUT

The application successfully displays an interactive image carousel with the following features:

| Feature | Description |
|---|---|
| 🖼️ Image Display | Displays images one at a time. |
| ⬅️ Previous Button | Moves to the previous image. |
| ➡️ Next Button | Moves to the next image. |
| 🔵 Navigation Dots | Allows direct image selection. |
| ⏱️ Auto-Rotation | Changes images every 3 seconds. |
| 🔢 Image Counter | Displays the current image number. |

### Output Application Screenshot

<img width="1672" height="941" alt="image" src="https://github.com/user-attachments/assets/1e56e773-a533-4525-a3e9-f7c9d3273bb4" />


---

## 🧠 CONCEPTS LEARNED

- Understanding React Functional Components.
- Managing component state using `useState()`.
- Handling side effects using `useEffect()`.
- Implementing image navigation using event handlers.
- Using `setInterval()` and `clearInterval()`.
- Working with JavaScript array indexing and modulo operators.
- Designing responsive layouts using CSS.

## ✅ RESULT

Thus, the **Image Carousel application using React Hooks** was successfully developed and executed with Previous and Next navigation controls, navigation indicators, and automatic image rotation.

---
