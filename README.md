# Cilider

Plataforma empresarial desarrollada con Laravel, React,
TypeScript, Inertia.js y PostgreSQL.

## Tecnologías

- Laravel 13
- React 19 y TypeScript
- Inertia.js
- PostgreSQL 18
- Docker + Laravel Sail
- Vite

## Requisitos

- Git
- Docker con Docker Compose
- En Windows: Docker Desktop y WSL2

No es necesario instalar PHP, Node.js ni PostgreSQL
directamente en el equipo.

## Instalación

### 1. Clonar el proyecto

```bash
git clone https://github.com/PabloYLA-GH/conexion_empresarial.git
cd conexion_empresarial
```

### 2. Crear variables de entorno

```bash
cp .env.example .env
```

Revisar los puertos y credenciales de desarrollo en .env.

### 3. Instalar Composer mediante Docker

```bash
docker run --rm \
  --user "$(id -u):$(id -g)" \
  -e HOME=/tmp \
  -e COMPOSER_HOME=/tmp/composer \
  -v "$PWD:/app" \
  -w /app \
  composer:2 install --no-scripts --no-interaction
```

### 4. Iniciar Docker

```bash
./vendor/bin/sail up -d
```

### 5. Completar dependencias

```bash
./vendor/bin/sail artisan package:discover
./vendor/bin/sail npm ci
```

### 6. Configurar Laravel

```bash
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan migrate
```

### 7. Iniciar frontend

```bash
./vendor/bin/sail npm run dev
```

## Acceso

- Aplicación: http://localhost:8000
- Vite: http://localhost:5173

## Empresas de la primera etapa

Las fichas visibles en inicio y directorio se editan en
`resources/js/data/companies.ts`. Cada empresa se agrega una sola vez al arreglo
`companies`. Con `featured: true` también aparece en inicio.
Cada ficha debe incluir `category` y `location`: el directorio crea las opciones
de filtro a partir de esos valores, por lo que conviene escribirlos siempre con
el mismo formato. La búsqueda y el orden se aplican en el navegador.

Guarda la imagen en `public/images/companies/<slug>/cover.webp` y escribe en la
ficha la ruta `/images/companies/<slug>/cover.webp` (sin `public`). Para las
tarjetas, prepara una imagen de aproximadamente 800 × 500 píxeles y comprímela
antes de agregarla al repositorio. La empresa ficticia de ejemplo usa un PNG
que ya existía en el proyecto.

Al desplegar el proyecto en el VPS, copia también `public/images/companies/`.
Estas imágenes son archivos públicos y no dependen de la base de datos.

## Modo presentación

Con `PRESENTATION_MODE=true` (valor predeterminado), solo se pueden visitar las
páginas públicas `/`, `/directory`, `/coming-soon`,
`/pre-registro`, `/aviso-de-privacidad` y `/terminos-de-uso`, además de `/up`
para comprobar el estado del servidor. Solo `POST /pre-registro` puede escribir
datos. Las rutas de cuenta, panel y ajustes
permanecen en el código, pero responden con 404 en este modo. Los enlaces de
registro de cuenta llevan al pre-registro y los de acceso siguen ocultos.
Para volver a habilitar las rutas privadas en una etapa
posterior, cambia `PRESENTATION_MODE=false` en el entorno y actualiza la
configuración en caché si corresponde.

## Pre-registro

El formulario público `/pre-registro` guarda las solicitudes en la tabla
`pre_registrations`. No crea usuarios ni publica empresas en el directorio.
Se capturan tipo de interesado, nombre de contacto, correo y teléfono. Para
empresas se exigen nombre, giro, ubicación, descripción, al menos un interés
de colaboración y autorización de revisión. Sitio web, red social y mensaje
son opcionales. Se guardan las fechas de autorización correspondientes.
El formulario limita los envíos a cinco por minuto por dirección IP.

Después de desplegar esta versión en el VPS, ejecuta `php artisan migrate`
para crear o actualizar la tabla. Los registros se consultan directamente en
la base de datos; no hay una vista pública para mostrar los datos recibidos.

## Verificación

```bash
./vendor/bin/sail artisan test
./vendor/bin/sail npm run build
```

## Trabajo colaborativo

- main: código integrado y estable.
- feature/\*: desarrollo de funcionalidades.
- fix/\*: corrección de errores.
- Todas las funcionalidades se integran mediante Pull Requests.

No subir archivos .env, credenciales ni datos locales.

Cada desarrollador utiliza su propia base de datos PostgreSQL.
Los cambios estructurales se comparten mediante migraciones.
