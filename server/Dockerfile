# Usar imagen base de Node.js
FROM node:18-alpine

# Información del autor
LABEL maintainer="Carlos Rafael Ramos Molina"
LABEL description="API REST Backend con Node.js y Express"

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install --production

# Copiar todo el código fuente (incluyendo carpeta src)
COPY . .

# Exponer puerto
EXPOSE 5000

# Variables de entorno por defecto
ENV PORT=5000
ENV DB_HOST=mysql-carlos
ENV DB_USER=carlos
ENV DB_PASSWORD=carlos123
ENV DB_NAME=db_carlos_ramos

# Comando para iniciar la aplicación desde src/
CMD ["node", "src/server.js"]