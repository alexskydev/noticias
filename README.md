# Buscador de Noticias

Aplicación frontend en **Angular 11** que consulta los titulares más recientes a través de [News API](https://newsapi.org/) y permite filtrarlos por **país** y **categoría**. La interfaz usa el tema **Bootswatch Darkly** (Bootstrap 4) y tipografía **Raleway**.

Proyecto generado con [Angular CLI](https://github.com/angular/angular-cli) **11.0.2**.

---

## Características

- Filtrado de noticias por categoría (General, Negocios, Entretenimiento, Salud, Ciencia, Deportes, Tecnología).
- Filtrado por país (Colombia por defecto, más Ecuador, Perú, Argentina, Brasil, Chile, Uruguay, México, Costa Rica, Panamá, Venezuela, Estados Unidos y España).
- Listado en tarjetas con imagen, fuente, título, descripción y enlace a la noticia original.
- Indicador de carga (spinner) mientras se obtiene la respuesta de la API.
- Comunicación entre componentes con `@Input` / `@Output` y un servicio HTTP centralizado.

---

## Stack tecnológico

| Tecnología | Versión (aprox.) | Uso |
|---|---|---|
| Angular | ~11.0.1 | Framework de la SPA |
| TypeScript | ~4.0.2 | Lenguaje |
| RxJS | ~6.6.0 | Observables / HTTP |
| Angular Forms | FormsModule | Selects con `ngModel` |
| HttpClient | HttpClientModule | Llamadas a News API |
| Bootstrap / Bootswatch Darkly | 4.5.3 (CDN) | Estilos |
| Karma + Jasmine | — | Tests unitarios |
| Protractor | — | Tests e2e (legado de Angular 11) |

---

## Requisitos previos

- **Node.js** compatible con Angular 11: idealmente **14.x** o **16.x**.
- **npm** (incluido con Node).
- Cuenta / API key de [News API](https://newsapi.org/) (la app ya incluye una key en el servicio; conviene usar la tuya).

### Compatibilidad con Node moderno (18–24)

Angular 11 y su toolchain (Webpack / webpack-dev-server) **no están pensados para Node 24**.

Comportamiento típico:

| Comando | Node 14/16 | Node 24 |
|---|---|---|
| `ng serve` / `npm start` | OK | Suele fallar (`No such module: http_parser` por `websocket-driver`) |
| `ng build` | OK | Puede funcionar con `NODE_OPTIONS=--openssl-legacy-provider` |

Recomendación: usar una versión de Node soportada (nvm-windows, fnm, etc.) para desarrollo con hot reload. Un build estático + servidor de archivos solo sirve como preview puntual, no como flujo de desarrollo.

---

## Instalación

```bash
git clone <url-del-repositorio>
cd noticias
npm install
```

Si aparecen conflictos de peers en árboles muy antiguos:

```bash
npm install --legacy-peer-deps
```

---

## Cómo ejecutar en local

### Servidor de desarrollo (recomendado)

```bash
npm start
# equivalente: ng serve
```

Abre [http://localhost:4200/](http://localhost:4200/). La app se recarga al guardar cambios en el código fuente.

### Build de producción

```bash
npm run build
# o: ng build --prod
# (en CLI 11 también: ng build --configuration=production)
```

Los artefactos quedan en:

```text
dist/noticias/
```

Sirve esa carpeta con cualquier servidor estático (IIS, Nginx, `npx serve`, etc.).

### Otros scripts

| Script | Comando | Descripción |
|---|---|---|
| `start` | `ng serve` | Desarrollo en `localhost:4200` |
| `build` | `ng build` | Build (por defecto development según config del CLI) |
| `test` | `ng test` | Tests unitarios con Karma |
| `lint` | `ng lint` | Análisis estático (TSLint en este proyecto) |
| `e2e` | `ng e2e` | Tests end-to-end con Protractor |

---

## Estructura del proyecto

```text
noticias/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── formulario/          # Selects de categoría y país + emit del filtro
│   │   │   ├── listado-noticias/    # Grid de tarjetas con los articles
│   │   │   └── navbar/              # Barra superior con título configurable
│   │   ├── services/
│   │   │   └── noticia.service.ts   # HTTP GET a News API (top-headlines)
│   │   ├── shared/
│   │   │   └── spinner/             # Indicador de carga
│   │   ├── app.component.*          # Orquesta formulario, spinner y listado
│   │   └── app.module.ts            # Declaraciones e imports (Forms, HttpClient)
│   ├── assets/
│   ├── environments/                # environment.ts / environment.prod.ts
│   ├── index.html                   # Bootswatch + Google Fonts
│   ├── main.ts
│   ├── polyfills.ts
│   └── styles.css
├── e2e/                             # Protractor
├── angular.json
├── package.json
└── README.md
```

---

## Flujo de la aplicación

1. **`NavbarComponent`** muestra el título (`Buscador de Noticias`) recibido por `@Input`.
2. **`FormularioComponent`** mantiene `categoriaSeleccionada` y `paisSeleccionado`. Al enviar el formulario emite `{ categoria, pais }` por el `@Output` `parametrosSeleccionados`.
3. **`AppComponent.buscarNoticias()`** pone `loading = true`, limpia el listado, espera ~1 s (efecto visual) y llama a `NoticiaService.getNoticias()`.
4. **`NoticiaService`** hace `GET` a:

   ```text
   https://newsapi.org/v2/top-headlines?country={pais}&category={categoria}&apiKey={KEY}
   ```

5. Con la respuesta, `AppComponent` asigna `data.articles` a `listNoticias` y desactiva el spinner.
6. **`ListadoNoticiasComponent`** recibe el array por `@Input` y renderiza cada noticia (imagen, fuente, título, descripción, enlace).

```text
[Formulario] --parametrosSeleccionados--> [AppComponent] --HTTP--> [NoticiaService / News API]
                                              |
                                              +--> [Spinner] (mientras loading)
                                              |
                                              +--> [ListadoNoticias] (listNoticias)
```

---

## API (News API)

- Endpoint usado: **Top Headlines** (`/v2/top-headlines`).
- Parámetros: `country`, `category`, `apiKey`.
- La clave actual está **hardcodeada** en `src/app/services/noticia.service.ts`.

### Recomendación de seguridad

No subas claves reales a repositorios públicos. Idealmente:

1. Obtén tu propia key en [newsapi.org](https://newsapi.org/).
2. Muévela a `environment.ts` / `environment.prod.ts` (o variables de entorno del hosting).
3. Sustituye la URL del servicio para leer `environment.newsApiKey`.

**Nota:** El plan gratuito de News API suele restringir peticiones desde el navegador en producción (CORS / “Developer plan”). En local suele funcionar; en un sitio público puede hacer falta un backend proxy.

---

## Componentes y responsabilidades

| Componente / servicio | Selector / archivo | Rol |
|---|---|---|
| `AppComponent` | `app-root` | Estado global de listado y loading; orquesta la búsqueda |
| `NavbarComponent` | `app-navbar` | Título de la app |
| `FormularioComponent` | `app-formulario` | UI de filtros y emisión de parámetros |
| `ListadoNoticiasComponent` | `app-listado-noticias` | Presentación de resultados |
| `SpinnerComponent` | `app-spinner` | Feedback visual de carga |
| `NoticiaService` | `noticia.service.ts` | Cliente HTTP hacia News API |

---

## UI y estilos

- Tema oscuro vía CDN: Bootswatch **Darkly**.
- Fuente de encabezados: **Raleway** (Google Fonts).
- Layout con clases Bootstrap (`container`, `jumbotron`, `card`, `row`, etc.).
- Estilos propios en los `.css` de cada componente y en `src/styles.css`.

---

## Tests

### Unitarios

```bash
npm test
```

Karma abre el navegador configurado y ejecuta los specs (`*.spec.ts`).

### End-to-end

```bash
npm run e2e
```

Usa Protractor (legado). En entornos modernos puede requerir configuración adicional de WebDriver/Chrome.

---

## Scaffolding (Angular CLI)

```bash
ng generate component nombre-del-componente
ng generate service nombre-del-servicio
# También: directive | pipe | class | guard | interface | enum | module
```

Más ayuda: `ng help` o la [documentación del Angular CLI](https://angular.io/cli).

---

## Solución de problemas

| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| `No such module: http_parser` al hacer `ng serve` | Node demasiado nuevo (p. ej. 24) | Usar Node 14/16 |
| Error OpenSSL / `digital envelope routines` en build | OpenSSL 3 + Webpack antiguo | Node más antiguo, o `NODE_OPTIONS=--openssl-legacy-provider` solo para build |
| `"wmic.exe" no se reconoce` | Windows reciente sin WMIC | Suele ser ruido del CLI viejo; no bloquea el build si el resto funciona |
| Noticias vacías / error HTTP 401 | API key inválida o agotada | Renovar key en News API y actualizar el servicio |
| CORS / bloqueo en deploy | Plan Developer de News API | Proxy backend o plan adecuado |

---

## Licencia / uso

Proyecto de práctica / frontend. El contenido de las noticias pertenece a sus fuentes originales vía News API; respeta los [términos de News API](https://newsapi.org/terms) al redistribuir o publicar la aplicación.
