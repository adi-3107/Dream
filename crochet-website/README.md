# DreamyStitchCrochet - Handcrafted Crochet Website

Welcome to the **DreamyStitchCrochet** project! This repository contains the source code for a beautiful, responsive, and interactive e-commerce landing page dedicated to handcrafted artisan wool accessories, specifically highlighting unique crochet hair ties.

This platform showcases the products through elegant design, smooth carousels, and a warm, inviting aesthetic that highlights the "handmade with love" nature of the brand.

---

## 📑 Table of Contents

- [Overview](#overview)
- [Website Sections](#website-sections)
- [Image Paths & Assets](#image-paths--assets)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)

---

## 🌟 Overview

**DreamyStitchCrochet** is a front-end web project built to serve as a storefront and portfolio for a slow-fashion, handcrafted brand run by maker "Mansi." It features:
- A responsive navigation bar with a mobile menu.
- A functional shopping cart UI (adds items with a toast notification).
- Interactive carousels for showcasing products.
- A clean and modern user interface using a complimentary palette of natural, earthy tones (Blush, Sage Green, Terracotta).

---

## 🏗️ Website Sections

The website is logically divided into the following key sections:

### 1. Navigation Bar (`<nav class="navbar">`)
- **Branding:** DreamyStitchCrochet Logo.
- **Links:** Jump links to `Shop`, `About`, and `Contact`.
- **Actions:** A shopping cart icon with an item counter, and a hamburger menu for mobile responsiveness.

### 2. Hero Section (`<header class="hero">`)
- A visually striking full-height landing area.
- Features a close-up textured background of crochet stitching.
- Call to action: "Shop the Collection" button.

### 3. Signature Collection / Categories (`<section class="categories" id="categories">`)
- Highlights the core product offerings: Muted Blush, Sage Green, and Terracotta hair ties.
- Uses a clean grid layout to beautifully display product images and their labels.

### 4. Bestsellers Carousel (`<section class="bestsellers" id="shop">`)
- An interactive component allowing users to scroll horizontally through the top-selling items.
- Each product card contains the image, title, price, and an "Add to Cart" button.
- Includes left and right navigation arrows.

### 5. About the Maker (`<section class="about" id="about">`)
- A personal section introducing "Mansi", the creator behind the brand.
- Briefly tells the brand's story—moving from a hobby to a passion for high-quality, sustainable materials.
- Includes a portrait of the maker and an elegant signature overlay.

### 6. Newsletter (`<section class="newsletter">`)
- A subscription form encouraging users to join the community for a 10% discount.
- Implements simple form validation and a success feedback message upon submission.

### 7. Footer (`<footer id="contact">`)
- Contains brand summary and social media links (Instagram, Pinterest, TikTok).
- Quick links for Shop navigation and Customer Care (Shipping, Returns, FAQ).
- Copyright information.

### 8. Cart Toast Notification (`<div class="cart-toast" id="cartToast">`)
- A floating, pop-up alert that confirms when a user adds a product to their cart.

---

## 🖼️ Image Paths & Assets

This project utilizes several high-quality images to bring the crochet aesthetic to life. All local image assets are stored in the `assets/` directory. 

Here is the detailed breakdown of every image path used on the website:

### Local Assets (Stored in `/assets`)

| Image Name | Path | Usage / Section |
| :--- | :--- | :--- |
| **Hero Background** | `assets/hero_banner.png` | Used as the expansive background image for the Hero Section. Shows close-up textured crochet stitching. |
| **Blush Hair Tie** | `assets/hair_tie_blush.png` | Used in the Signature Collection grid and Bestsellers Carousel. Represents the "Muted Blush / Rose Quartz" product. |
| **Sage Hair Tie** | `assets/hair_tie_sage.png` | Used in the Signature Collection grid and Bestsellers Carousel. Represents the "Sage Green" product. |
| **Terracotta Hair Tie** | `assets/hair_tie_terracotta.png` | Used in the Signature Collection grid and Bestsellers Carousel. Represents the "Terracotta" product. |
| **Maker Portrait** | `assets/maker_portrait.jpg` | Used in the "About the Maker" section to show Mansi working on her crafts. |

### External Assets

| Image Description | External Link | Usage / Section |
| :--- | :--- | :--- |
| **Mansi's Signature** | `https://upload.wikimedia.org/.../Handwritten_signature.png` | Used at the bottom of the "About the Maker" bio text. Styled with blending modes for an authentic ink look. |

*(Note: FontAwesome icons are also dynamically loaded via external CDN for the cart, mobile menu, social links, and carousel arrows).*

---

## 💻 Technologies Used

- **HTML5:** Semantic structuring of all the website elements.
- **CSS3:** Custom styles, Flexbox, Grid, CSS variables, and responsive media queries.
- **JavaScript (Vanilla):** DOM manipulation for the mobile menu, interactive product carousel, cart counter, and toast notifications.
- **Google Fonts:** `Inter` (sans-serif for body) and `Libre Baskerville` (serif for elegant headings).
- **FontAwesome:** Scalable vector icons.

---

## 🚀 Getting Started

To run this project locally, you don't need any complex build tools or servers. 

1. **Clone or Download** the repository to your local machine.
2. **Navigate** to the project folder (`crochet-website`).
3. **Open `index.html`** in your preferred web browser. 
   - *Alternatively, use an extension like VS Code's "Live Server" for auto-reloading during development.*

Enjoy exploring DreamyStitchCrochet!
