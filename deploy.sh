#!/usr/bin/env bash
# Harsh Pandey Portfolio — Firebase & Vercel Deploy Helper
# Project ID: portfolio-782ef

echo "================================================="
echo "   Harsh Pandey Portfolio — Deployment Hub       "
echo "   Firebase Project: portfolio-782ef             "
echo "================================================="
echo ""
echo "Select deployment action:"
echo "1) Deploy to Firebase Hosting (portfolio-782ef)"
echo "2) Firebase Login (if not logged in)"
echo "3) Deploy to Vercel"
echo "4) Start Local Server (http://localhost:3000)"
echo "5) Exit"
echo ""

read -p "Enter choice [1-5]: " choice

case $choice in
  1)
    echo ""
    echo ">> Deploying to Firebase Hosting (portfolio-782ef)..."
    ./firebase deploy --only hosting --project portfolio-782ef
    ;;
  2)
    echo ""
    echo ">> Logging in to Firebase..."
    ./firebase login
    ;;
  3)
    echo ""
    echo ">> Deploying to Vercel..."
    npx vercel --prod 2>/dev/null || echo "Please import this project at https://vercel.com/new"
    ;;
  4)
    echo ""
    echo ">> Starting local development server on http://localhost:3000..."
    python3 -m http.server 3000
    ;;
  *)
    echo "Exiting."
    ;;
esac
