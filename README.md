# ReservaFlow — Landing Page Comercial SaaS

ReservaFlow es una plataforma SaaS de gestión, control y reservas en línea diseñada para barberías, salones de belleza, centros de estética y negocios de servicios que operan mediante citas.

---

## 📂 1. Estructura del Proyecto

```text
├── .env.example               # Declaración de variables de entorno (Resend, Site URL)
├── index.html                 # HTML principal con fuentes (Inter), Open Graph y metadata
├── metadata.json              # Configuración de nombre y capacidades del applet
├── package.json               # Dependencias (React 19, Vite, Express, Resend, Motion, Tailwind CSS v4)
├── server.ts                  # Servidor Express API + Resend handler + Sitemap + Rate Limiter + Escaping
├── tsconfig.json              # Configuración estricta de TypeScript (strict: true)
├── vite.config.ts             # Configuración de Vite y plugins
└── src/
    ├── main.tsx               # Punto de entrada de React DOM
    ├── index.css              # Configuración de Tailwind CSS v4 y paleta de colores
    ├── types.ts               # Interfaces y tipos de TypeScript (DemoFormData, ActivePage)
    ├── App.tsx                # Componente principal, enrutamiento SPA y layout
    └── components/
        ├── Header.tsx          # Menú fijo, enlaces con scroll suave y responsive drawer
        ├── HeroSection.tsx     # Hero con badge, titulares, CTAs y agenda operativa interactiva
        ├── QuickBenefits.tsx   # Franja con 4 pilares de beneficios principales
        ├── CurrentProblem.tsx  # Comparativa gráfica "Sin ReservaFlow" vs "Con ReservaFlow"
        ├── HowItWorksSection.tsx # Sección "ReservaFlow en acción"
        ├── InteractiveFlowDemonstration.tsx # Simulación interactiva de reserva y agenda en tiempo real
        ├── FourStepProcess.tsx # Proceso operativo en 4 pasos (Configura, Recibe, Organiza, Controla)
        ├── CoreFeatures.tsx    # Tarjetas compactas de funciones (Citas, Clientes, Equipo, Servicios)
        ├── IntermediateCTA.tsx # Franja de conversión intermedia
        ├── FAQSection.tsx      # Acordeón accesible de preguntas frecuentes
        ├── Footer.tsx          # Pie de página comercial, enlaces y copyright
        ├── DemoForm.tsx        # Formulario de solicitud de demostración con validación, honeypot y Resend
        ├── DemoModal.tsx       # Ventana modal emergente accesible con trampa de foco y Escape
        ├── DemoPage.tsx        # Vista independiente para la ruta /demo
        ├── PrivacyPage.tsx     # Vista independiente para la ruta /privacidad
        └── TermsPage.tsx       # Vista independiente para la ruta /terminos
```

---

## 🛠️ 2. Requisitos Previos e Instalación

1. **Node.js**: Se requiere Node.js v20.0.0 o superior.
2. **Instalar dependencias**:
   ```bash
   npm install
   ```

---

## 🔑 3. Configuración de Variables de Entorno (`.env.example`)

Crea un archivo `.env` o `.env.local` en la raíz del proyecto basándote en `.env.example`:

```env
# Clave de API de Resend para envío de correos (https://resend.com)
RESEND_API_KEY="re_123456789"

# Correo electrónico que recibirá las solicitudes de demostración
CONTACT_TO_EMAIL="demo@reservaflow.app"

# Correo remitente configurado en Resend
RESEND_FROM_EMAIL="ReservaFlow <onboarding@resend.dev>"

# URL del sitio web (para OpenGraph y Sitemap)
NEXT_PUBLIC_SITE_URL="https://reservaflow.app"

# Puerto de ejecución del servidor Express
PORT=3000
```

---

## 🧱 4. Funcionalidades Destacadas

- **Simulación Interactiva de Reservas**: Prueba en tiempo real de selección de cliente, servicio, colaborador y horario con detección de conflictos ocupados y actualización inmediata de la agenda reflejada.
- **Seguridad y Validación Estricta**: Sanitización de entradas con escape de HTML, honeypot anti-spam, tiempo mínimo de llenado y limitador de tasa (rate limiting) por IP.
- **Accesibilidad Completa (a11y)**: Navegación por teclado, atributos `aria-live`, `aria-pressed`, `aria-invalid`, vinculación estricta de labels e inputs y trampa de foco en modales.
- **Sitemap y SEO**: Generación automática de `sitemap.xml` y `robots.txt` desde el servidor Express.

---

## 🚀 5. Pasos para Ejecutar en Desarrollo

Para iniciar el servidor de desarrollo en el puerto `3000`:

```bash
npm run dev
```

Abre tu navegador en `http://localhost:3000`.

---

## 🧪 6. Validación y Compilación

Para ejecutar la comprobación de tipos de TypeScript sin emitir código:

```bash
npm run lint
```

Para construir el paquete de producción con esbuild + vite:

```bash
npm run build
```

Para probar la compilación de producción localmente:

```bash
npm start
```

