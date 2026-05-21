# Phase 1 – React Fundamentals

## Project: Products Listing Page 🛍️

A simple React Products Listing application built using:

* React
* Vite
* Tailwind CSS

The project displays tech products as reusable product cards similar to real e-commerce websites. 

---

# Topics Covered

## 1. What is React?

React is a JavaScript library used to build fast and reusable user interfaces.

### Why React Exists

* Reusable components
* Better UI management
* Faster rendering
* Simplified frontend development

---

# 2. Vite + React Setup

The project uses:

* Vite for fast development
* React for UI building
* Tailwind CSS for styling

---

# 3. JSX

JSX allows writing JavaScript and UI together.

### Example

```javascript id="mpq72x"
function App() {
  return <h1>Hello React</h1>;
}
```

---

# 4. Components

React applications are built using components.

### Components Used

```plaintext id="7a3nwp"
App
 └── Products
        └── Product
```

---

# 5. Props

Props are used to pass data from parent to child components.

### Example

```javascript id="7x21dn"
<Product product={item} />
```

---

# 6. Conditional Rendering & Lists

The project uses:

* `.map()` for rendering product cards
* Dynamic UI generation

### Example

```javascript id="c9g3rp"
products.map(product => (
  <Product key={product.productId} product={product} />
))
```

---

# Project Features

## ✅ Products Listing

* Display 10 tech products
* Responsive card layout
* Reusable Product component

## ✅ Product Information Display

Each card shows:

* Product image
* Product name
* Brand
* Description
* Price

## ✅ Component Reusability

* Single Product component reused for all products
* No duplicate code

---

# Component Responsibilities

## App.jsx

Root component of the application.

---

# Products.jsx (Parent)

Responsible for:

* Holding products array
* Looping through products using `.map()`
* Passing data to child component using props

---

# Product.jsx (Child)

Responsible for displaying:

* Product image
* Product title
* Brand name
* Description
* Price card UI

---

# React Concepts Practiced

| Concept      | Usage               |
| ------------ | ------------------- |
| Components   | UI splitting        |
| Props        | Data passing        |
| JSX          | UI rendering        |
| `.map()`     | Dynamic rendering   |
| Tailwind CSS | Styling             |
| Reusability  | Reusable components |

---

# Tailwind CSS Usage

Tailwind was used for:

* Responsive grid layouts
* Card styling
* Spacing & typography
* Hover effects

---

# Ground Rules Followed

✅ Products array stored only in parent component
✅ Child component receives data only through props
✅ One reusable Product component used for all cards
✅ Tailwind CSS used for styling

---

# Learning Outcomes

After completing this project, you learned:

* React component structure
* Parent-child communication
* Dynamic rendering with `.map()`
* Passing props
* JSX syntax
* Building reusable UI components

These concepts are foundational for modern frontend development using:

* React
* Component-based architectures

---

# Technologies Used

| Technology   | Purpose          |
| ------------ | ---------------- |
| JavaScript   | Logic            |
| React        | UI library       |
| Vite         | Development tool |
| Tailwind CSS | Styling          |
| JSX          | UI syntax        |
