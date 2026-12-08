# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Guía para trabajar en este repositorio.

## Stack

- Laravel 13 (PHP 8.5 en Sail)
- React 19 + TypeScript con Inertia.js (starter kit oficial de React)
- PostgreSQL 18
- Docker con Laravel Sail (`compose.yaml`)

## Comandos

```bash
./vendor/bin/sail up -d                        # levantar contenedores (app en :8000, Vite en :5173)
./vendor/bin/sail npm run dev                  # servidor de Vite
./vendor/bin/sail artisan test                 # pruebas
./vendor/bin/sail artisan test --filter=test_nombre_del_metodo   # una sola prueba
./vendor/bin/sail artisan test tests/Feature/Database/ProfileTest.php
./vendor/bin/sail artisan migrate:fresh --seed # reconstruir la base local con datos de prueba
./vendor/bin/sail bin pint                     # formato (vendor/bin/pint)
./vendor/bin/sail bin phpstan analyse          # análisis estático, Larastan nivel 7 (vendor/bin/phpstan)
./vendor/bin/sail npm run check                # lint + formato del frontend (vite-plus: `vp check`; `check:fix` corrige)
./vendor/bin/sail npm run types:check          # tsc --noEmit
./vendor/bin/sail composer ci:check            # todo lo anterior: npm check + tsc + pint --test + phpstan + pruebas
```

PHP no está instalado en el equipo, así que las herramientas de `vendor/bin` se ejecutan dentro del contenedor con `sail bin`.

El frontend usa vite-plus (`vp`) en lugar de Vite/ESLint/Prettier directos; su configuración de lint y formato está en `vite.config.ts`.

Todo cambio debe pasar Pint y Larastan nivel 7 antes de abrir un Pull Request.

Antes de cualquier push, ejecuta `./vendor/bin/sail composer ci:check`; es exactamente lo que corre la CI.

## Arquitectura

- **Rutas → páginas Inertia.** `routes/web.php` y `routes/settings.php` mapean a componentes en `resources/js/pages/` (`Route::inertia('directorio', 'directorio')` renderiza `pages/directorio.tsx`). Las vistas públicas (`home`, `directorio`, `vinculaciones`, `proximamente`) aún usan datos estáticos del frontend, no consultas a la base.
- **Wayfinder.** `resources/js/routes`, `resources/js/actions` y `resources/js/wayfinder` los genera el plugin de Vite a partir de las rutas y controladores de Laravel; están en `.gitignore` y no se editan a mano. En el frontend se importan rutas tipadas (`import { directory, register } from '@/routes'`).
- **Autenticación con Fortify + aprobación administrativa.** El registro (`CreateNewUser`) crea en una transacción el `User` y su `Profile` en estado `pending`, con ubicación, categoría y contacto principales. `RegisteredMemberController` reemplaza al controlador de Fortify para **no** iniciar sesión tras registrarse y redirige a `registration.pending`. Solo entran los usuarios con `approval_status = approved`: lo comprueban `Fortify::authenticateUsing` (en `FortifyServiceProvider`) y el middleware `EnsureApprovedAccount` (en el grupo `web`, también después de la petición para cubrir passkeys y 2FA).
- **Dominio.** `User` 1→N `Profile` (identificado públicamente por `public_id` ULID y `slug`), que tiene `locations`, `contacts`, `categories` (pivote con `is_primary`), `offerings`, `opportunities` (vinculaciones, con moderación) y `applications`. La lógica de negocio con reglas de autorización va en clases de `app/Actions/` (p. ej. `Opportunities/SubmitApplication`), apoyada en los scopes `Profile::published()` y `Opportunity::publiclyVisible()`.
- **PostgreSQL.** Una migración habilita las extensiones `unaccent` y `pg_trgm`.
- **Shadcn/ui.** `resources/js/components/ui/*` viene del starter kit y está excluido del lint y del formato.

## Idioma

- Código en inglés: clases, métodos, funciones, variables, componentes de React, tablas, columnas y rutas.
- Interfaz en español: textos visibles para el usuario, mensajes de validación y correos.
- Documentación técnica, comentarios explicativos, descripciones de Pull Requests y comunicación con el equipo en español.
- Commits en inglés con [Conventional Commits](https://www.conventionalcommits.org/): `tipo(ámbito opcional): descripción` en imperativo y minúsculas, p. ej. `feat(auth): add account approval flow`, `fix(directory): correct card photo height on mobile`. Tipos habituales: `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `chore`, `ci`, `build`, `perf`. Los commits anteriores en español no siguen esta convención; no reescribir el historial.

## Modelos

Seguir el estilo de `app/Models/User.php`:

- Usar los atributos `#[Fillable([...])]` y `#[Hidden([...])]` en lugar de las propiedades `$fillable` y `$hidden`.
- Definir los casts en el método `casts(): array`, no en la propiedad `$casts`.
- Documentar cada columna con docblocks `@property` (tipos incluidos, `Carbon|null` para fechas) para que Larastan pueda analizarlas.
- Declarar `HasFactory` con genéricos: `/** @use HasFactory<ModelFactory> */`.
- Declarar las relaciones con genéricos en el docblock: `@return BelongsTo<MemberType, $this>`.
- Si una columna tiene valor por defecto en la base, repetirlo en `protected $attributes` del modelo. Así un modelo recién creado no queda con `null` hasta recargarlo (ver `User::$attributes` y `Profile::$attributes`).
- No incluir en `#[Fillable]` los campos que solo puede cambiar un administrador (`users.role`; en `profiles`: `status`, `is_featured`, `featured_order`, `published_at`, `user_id`). Se asignan de forma explícita.

## Enums

- Van en `app/Enums/`, respaldados por `string`, con los casos y valores en inglés (`case InProgress = 'in_progress'`).
- Cada enum tiene un método `label()` que devuelve el texto en español para la interfaz.
- En la base se guardan como columna `string` con cast al enum en `casts()`. No usar `$table->enum()`: en PostgreSQL crea un CHECK que obliga a hacer una migración para agregar valores.

## Migraciones

- Usar clases anónimas (`return new class extends Migration`).
- Declarar claves foráneas con `foreignId('...')->constrained()`. Excepción: las FK a `countries` usan el código ISO (`char('country_code', 2)` + `foreign()->references('code')->on('countries')`).
- Agregar un índice explícito a cada clave foránea: PostgreSQL no los crea solo.
- Para reglas como «uno solo principal por perfil», usar índices únicos parciales con `DB::statement(... WHERE is_primary)`.
- Implementar siempre `down()`.
- Nunca usar `->after()`: PostgreSQL no lo admite y las columnas se añaden siempre al final.
- Nunca editar una migración que ya esté fusionada en `main`. Para cambiar el esquema, crear una migración nueva.

## Pruebas

- PHPUnit (no Pest), con el trait `RefreshDatabase`.
- Nombrar los métodos en `test_snake_case`.
- Toda tabla nueva lleva su factory y al menos una prueba.
- Las pruebas usan la base PostgreSQL `testing` (definida en `phpunit.xml`). No usar sqlite: el proyecto depende de funciones de PostgreSQL.

## Factories y seeders

- Faker no tiene locale `es_MX`: si se configura, cae a inglés. El proyecto usa `APP_FAKER_LOCALE=es_ES` (también en la CI); tu `.env` local debe tener el mismo valor.
- No usar formateadores de Faker que dependen del idioma (`state()`, `province()`, `words(n, true)`…). Lo mexicano (ciudades, estados, ladas, CP, razones sociales) sale de `database/data/mx.php` a través de `Database\Factories\Support\MexicanData`.
- Los dominios de correo y web de prueba usan `example.com`, que está reservado.
- Los teléfonos (WhatsApp y teléfono) se guardan en formato E.164, sin espacios: `+523312345678`. El formato para mostrarlos se aplica en la interfaz.
- Datos de catálogo (países, estados, tipos de integrante, categorías) en `CatalogSeeder`: debe poder ejecutarse varias veces sin duplicar (`upsert`/`updateOrCreate`) y es apto para producción.
- Datos falsos de demostración en `DemoProfileSeeder`: solo se ejecutan en `local` y `testing`.
