/**
 * Firebase App & Analytics Initialization
 * Project: portfolio-782ef
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyCjfOGWRGOax3q6JOnq6eERIvkQxQyMKNA",
  authDomain: "portfolio-782ef.firebaseapp.com",
  projectId: "portfolio-782ef",
  storageBucket: "portfolio-782ef.firebasestorage.app",
  messagingSenderId: "328785013025",
  appId: "1:328785013025:web:3238169e8de871fb673660",
  measurementId: "G-WY90S6ZXTP"
};

try {
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  window.__firebase_app = app;
  window.__firebase_analytics = analytics;
  console.log("Firebase & Analytics initialized successfully for portfolio-782ef");
} catch (err) {
  console.warn("Firebase initialization warning (non-blocking):", err);
}
