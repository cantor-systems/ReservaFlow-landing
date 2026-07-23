import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { Resend } from 'resend';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to escape HTML special characters to prevent injection
function escapeHtml(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Simple in-memory rate limiting map (IP -> timestamps array)
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5; // Max 5 requests per window

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];

  // Filter timestamps within window
  const validTimestamps = timestamps.filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );

  if (validTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(ip, validTimestamps);
    return true;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);
  return false;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '100kb' }));

  // API Route: Send Demo Request Email via Resend
  app.post('/api/demo', async (req: Request, res: Response) => {
    try {
      const clientIp =
        (req.headers['x-forwarded-for'] as string)?.split(',')[0] ||
        req.socket.remoteAddress ||
        'unknown';

      // Rate limit check
      if (isRateLimited(clientIp)) {
        return res.status(429).json({
          success: false,
          error:
            'Has realizado demasiadas solicitudes en poco tiempo. Por favor intenta de nuevo en unos minutos.',
        });
      }

      const {
        nombre,
        nombreNegocio,
        tipoNegocio,
        numeroColaboradores,
        telefonoWhatsApp,
        correo,
        mensajeOpcional,
        website,
        formTime,
      } = req.body;

      // Honeypot anti-spam check
      if (website) {
        // Silently return success without processing or sending email
        return res.status(200).json({
          success: true,
          message:
            'Recibimos tu solicitud. Nos pondremos en contacto contigo para coordinar la demostración.',
        });
      }

      // Minimum fill time check (2 seconds)
      if (formTime && Date.now() - Number(formTime) < 2000) {
        return res.status(400).json({
          success: false,
          error:
            'Solicitud enviada demasiado rápido. Por favor tómate un segundo para revisar los datos.',
        });
      }

      // Server-side field presence & length validations
      const cleanNombre = typeof nombre === 'string' ? nombre.trim() : '';
      const cleanNombreNegocio = typeof nombreNegocio === 'string' ? nombreNegocio.trim() : '';
      const cleanTipoNegocio = typeof tipoNegocio === 'string' ? tipoNegocio.trim() : '';
      const cleanNumeroColaboradores = typeof numeroColaboradores === 'string' ? numeroColaboradores.trim() : '';
      const cleanTelefono = typeof telefonoWhatsApp === 'string' ? telefonoWhatsApp.trim() : '';
      const cleanCorreo = typeof correo === 'string' ? correo.trim() : '';
      const cleanMensaje = typeof mensajeOpcional === 'string' ? mensajeOpcional.trim() : '';

      if (
        !cleanNombre ||
        !cleanNombreNegocio ||
        !cleanTipoNegocio ||
        !cleanNumeroColaboradores ||
        !cleanTelefono ||
        !cleanCorreo
      ) {
        return res.status(400).json({
          success: false,
          error: 'Todos los campos obligatorios deben ser completados.',
        });
      }

      if (
        cleanNombre.length > 100 ||
        cleanNombreNegocio.length > 120 ||
        cleanTelefono.length > 30 ||
        cleanCorreo.length > 254 ||
        cleanMensaje.length > 1000
      ) {
        return res.status(400).json({
          success: false,
          error: 'Uno o más campos superan la longitud máxima permitida.',
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(cleanCorreo)) {
        return res.status(400).json({
          success: false,
          error: 'Por favor, ingresa un correo electrónico válido.',
        });
      }

      const resendApiKey = process.env.RESEND_API_KEY;
      const contactToEmail = process.env.CONTACT_TO_EMAIL || 'demo@reservaflow.app';
      const resendFromEmail =
        process.env.RESEND_FROM_EMAIL || 'ReservaFlow <onboarding@resend.dev>';

      const isProduction = process.env.NODE_ENV === 'production';
      const hasValidResendKey =
        resendApiKey && resendApiKey !== 're_123456789' && resendApiKey.trim() !== '';

      if (hasValidResendKey) {
        const resend = new Resend(resendApiKey);

        const sendResult = await resend.emails.send({
          from: resendFromEmail,
          to: contactToEmail,
          subject: `Nueva Solicitud de Demostración: ${escapeHtml(cleanNombreNegocio)}`,
          html: `
            <div style="font-family: Arial, sans-serif; color: #172452; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #dee5f4; border-radius: 12px;">
              <h2 style="color: #061250; border-bottom: 2px solid #1660ff; padding-bottom: 8px;">Nueva Solicitud de Demostración ReservaFlow</h2>
              <p><strong>Nombre:</strong> ${escapeHtml(cleanNombre)}</p>
              <p><strong>Nombre del Negocio:</strong> ${escapeHtml(cleanNombreNegocio)}</p>
              <p><strong>Tipo de Negocio:</strong> ${escapeHtml(cleanTipoNegocio)}</p>
              <p><strong>Número de Colaboradores:</strong> ${escapeHtml(cleanNumeroColaboradores)}</p>
              <p><strong>WhatsApp / Teléfono:</strong> ${escapeHtml(cleanTelefono)}</p>
              <p><strong>Correo Electrónico:</strong> ${escapeHtml(cleanCorreo)}</p>
              <p><strong>Mensaje Opcional:</strong> ${cleanMensaje ? escapeHtml(cleanMensaje) : '<em>Sin mensaje</em>'}</p>
              <hr style="border: none; border-top: 1px solid #dee5f4; margin-top: 20px;" />
              <p style="font-size: 12px; color: #657291;">Enviado de forma segura desde el formulario comercial de ReservaFlow</p>
            </div>
          `,
        });

        if (sendResult.error) {
          console.error('[Resend Error] Failed to send email:', sendResult.error.message);
          return res.status(502).json({
            success: false,
            error:
              'No se pudo enviar el correo de notificación. Por favor intenta de nuevo o contáctanos directamente.',
          });
        }
      } else {
        if (isProduction) {
          return res.status(503).json({
            success: false,
            error:
              'El servicio de envío de solicitudes no está configurado actualmente en producción.',
          });
        }

        // Development mock logging without outputting sensitive raw emails/phones
        console.log(
          `[Dev Mock Demo Request] Business: "${cleanNombreNegocio}" (${cleanTipoNegocio}), Team: ${cleanNumeroColaboradores}`
        );
      }

      return res.status(200).json({
        success: true,
        message:
          'Recibimos tu solicitud. Nos pondremos en contacto contigo para coordinar una demostración de ReservaFlow.',
      });
    } catch (err: unknown) {
      console.error('[Demo API Exception] Error processing request:', err);
      return res.status(500).json({
        success: false,
        error:
          'Ocurrió un error al enviar tu solicitud. Intenta nuevamente o contáctanos directamente.',
      });
    }
  });

  // Robots.txt
  app.get('/robots.txt', (req: Request, res: Response) => {
    res.type('text/plain');
    res.send(`User-agent: *
Allow: /
Sitemap: ${process.env.NEXT_PUBLIC_SITE_URL || 'https://reservaflow.app'}/sitemap.xml
`);
  });

  // Sitemap.xml
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://reservaflow.app';
    res.type('application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${siteUrl}/demo</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${siteUrl}/privacidad</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>${siteUrl}/terminos</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
</urlset>`);
  });

  // Vite middleware for dev or static files for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ReservaFlow server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();

