FROM mcr.microsoft.com/playwright:v1.53.0-jammy

USER root

WORKDIR /app

# Utilidades + Java para Allure CLI
RUN apt-get update && apt-get install -y \
    openjdk-17-jre-headless \
    curl \
    unzip \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Instalar Allure CLI
ARG ALLURE_VERSION=2.34.1
RUN curl -L -o /tmp/allure.tgz https://github.com/allure-framework/allure2/releases/download/${ALLURE_VERSION}/allure-${ALLURE_VERSION}.tgz \
    && tar -zxvf /tmp/allure.tgz -C /opt/ \
    && ln -s /opt/allure-${ALLURE_VERSION}/bin/allure /usr/bin/allure \
    && rm /tmp/allure.tgz

# Copiar dependencias primero para aprovechar cache
COPY package*.json ./

RUN npm ci

# Copiar resto del proyecto
COPY . .

# Crear carpeta de resultados por si no existe
RUN mkdir -p /app/allure-results /app/allure-report

CMD ["npx", "playwright", "test"]