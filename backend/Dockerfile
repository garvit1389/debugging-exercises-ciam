FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application code
COPY . .

# Expose port
EXPOSE 5000

# BUG #4: The start script has a typo!
# In package.json, the "start" command says "nope index.js" instead of "node index.js"
# This will cause the container to exit immediately with "command not found"
CMD ["npm", "start"]
