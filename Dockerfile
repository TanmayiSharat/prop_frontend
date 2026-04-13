# Use node for building
FROM node:20-slim AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source
COPY . .

# Build the app
RUN npm run build

# Use a lightweight server to serve the static files
FROM node:20-slim

WORKDIR /app

# Install 'serve' package to serve static content
RUN npm install -g serve

# Copy built assets from build stage
COPY --from=build /app/dist ./dist

# The container must listen on the PORT environment variable for Cloud Run
# Default to 3000 if PORT is not set
ENV PORT=8080

# Start the server
CMD serve -s dist -l $PORT
