# Official image with browsers and system dependencies preinstalled
# (the tag should match the @playwright/test version in package.json)
FROM mcr.microsoft.com/playwright:v1.50.0-noble

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

CMD ["npx", "playwright", "test"]