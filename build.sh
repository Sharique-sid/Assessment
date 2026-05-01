#!/bin/bash
echo "Building frontend..."
cd frontend
npm install
npm run build
cd ..

echo "Copying frontend build to backend static folder..."
mkdir -p backend/src/main/resources/static
cp -r frontend/dist/* backend/src/main/resources/static/

echo "Building backend..."
cd backend
./mvnw clean package -DskipTests
cd ..
echo "Build complete. Jar is located in backend/target"
