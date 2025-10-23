# Etapa 1: Construcción
FROM node:18-alpine AS build

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar código fuente
COPY . .

# Construir la aplicación
RUN npm run build

# Etapa 2: Servir con servidor HTTP simple
FROM node:18-alpine

WORKDIR /app

# Instalar un servidor HTTP simple
RUN npm install -g serve

# Copiar archivos construidos
COPY --from=build /app/dist /app/dist

# Exponer puerto
EXPOSE 3000

# Comando para iniciar
CMD ["serve", "-s", "dist", "-l", "3000"]