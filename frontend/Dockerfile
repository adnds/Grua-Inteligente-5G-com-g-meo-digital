FROM node:18-alpine

WORKDIR /app

# Copia package files
COPY package.json package-lock.json ./

# Instala dependências
RUN npm ci

# Copia código
COPY . .

# Expõe porta
EXPOSE 5173

# Comando para dev
CMD ["npm", "run", "dev"]
