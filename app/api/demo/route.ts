import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { escapeHtml, isRateLimited } from '@/lib/api-utils';

export async function POST(req: Request) {
  try {
    // Get IP address for rate limiting
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';

    // Rate limit check
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Has realizado demasiadas solicitudes en poco tiempo. Por favor intenta de nuevo en unos minutos.',
        },
        { status: 429 }
      );
    }

    const body = await req.json();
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
    } = body;

    // Honeypot anti-spam check
    if (website) {
      // Silently return success without processing or sending email
      return NextResponse.json(
        {
          success: true,
          message: 'Recibimos tu solicitud. Nos pondremos en contacto contigo para coordinar la demostración.',
        },
        { status: 200 }
      );
    }

    // Minimum fill time check (2 seconds)
    if (formTime && Date.now() - Number(formTime) < 2000) {
      return NextResponse.json(
        {
          success: false,
          error: 'Solicitud enviada demasiado rápido. Por favor tómate un segundo para revisar los datos.',
        },
        { status: 400 }
      );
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
      return NextResponse.json(
        {
          success: false,
          error: 'Todos los campos obligatorios deben ser completados.',
        },
        { status: 400 }
      );
    }

    if (
      cleanNombre.length > 100 ||
      cleanNombreNegocio.length > 120 ||
      cleanTelefono.length > 30 ||
      cleanCorreo.length > 254 ||
      cleanMensaje.length > 1000
    ) {
      return NextResponse.json(
        {
          success: false,
          error: 'Uno o más campos superan la longitud máxima permitida.',
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanCorreo)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Por favor, ingresa un correo electrónico válido.',
        },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const contactToEmail = process.env.CONTACT_TO_EMAIL || 'demo@reservaflow.app';
    const resendFromEmail = process.env.RESEND_FROM_EMAIL || 'ReservaFlow <onboarding@resend.dev>';

    const isProduction = process.env.NODE_ENV === 'production';
    const hasValidResendKey = resendApiKey && resendApiKey !== 're_123456789' && resendApiKey.trim() !== '';

    if (hasValidResendKey) {
      const resend = new Resend(resendApiKey);

      const sendResult = await resend.batch.send([
        {
          from: resendFromEmail,
          to: [contactToEmail],
          replyTo: cleanCorreo,
          subject: `Nueva solicitud de demostración: ${escapeHtml(cleanNombreNegocio)}`,
          html: `
            <div style="font-family: Inter, Arial, sans-serif; color: #14181C; background-color: #FFFFFF; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #DCE2EA; border-radius: 12px;">
              <h2 style="color: #14181C; border-bottom: 2px solid #0D766E; padding-bottom: 10px; margin-top: 0;">Nueva Solicitud de Demostración ReservaFlow</h2>
              <p><strong>Nombre:</strong> ${escapeHtml(cleanNombre)}</p>
              <p><strong>Nombre del Negocio:</strong> ${escapeHtml(cleanNombreNegocio)}</p>
              <p><strong>Tipo de Negocio:</strong> ${escapeHtml(cleanTipoNegocio)}</p>
              <p><strong>Número de Colaboradores:</strong> ${escapeHtml(cleanNumeroColaboradores)}</p>
              <p><strong>WhatsApp / Teléfono:</strong> ${escapeHtml(cleanTelefono)}</p>
              <p><strong>Correo Electrónico:</strong> ${escapeHtml(cleanCorreo)}</p>
              <p><strong>Mensaje Opcional:</strong> ${cleanMensaje ? escapeHtml(cleanMensaje) : '<em>Sin mensaje</em>'}</p>
              <hr style="border: none; border-top: 1px solid #DCE2EA; margin-top: 20px;" />
              <p style="font-size: 12px; color: #64748B;">Enviado de forma segura desde el formulario comercial de ReservaFlow</p>
            </div>
          `,
        },
        {
          from: resendFromEmail,
          to: [cleanCorreo],
          replyTo: contactToEmail,
          subject: 'Recibimos tu solicitud de demostración de ReservaFlow',
          html: `
            <div style="font-family: Inter, Arial, sans-serif; color: #14181C; background-color: #FFFFFF; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #DCE2EA; border-radius: 12px;">
              <h2 style="color: #14181C; border-bottom: 2px solid #0D766E; padding-bottom: 10px; margin-top: 0;">Recibimos tu solicitud</h2>
              <p>Hola ${escapeHtml(cleanNombre)},</p>
              <p>Gracias por solicitar una demostración de ReservaFlow.</p>
              <p>Recibimos los datos de ${escapeHtml(cleanNombreNegocio)} y nos pondremos en contacto contigo para coordinar una sesión personalizada.</p>
              <p>Durante la demostración revisaremos cómo ReservaFlow puede ayudarte a organizar citas, clientes, servicios y colaboradores desde un solo lugar.</p>
              <br/>
              <p style="color: #14181C;">Equipo ReservaFlow<br/>
              <a href="https://www.reservaflow.app" style="color: #0D766E; font-weight: 600; text-decoration: none;">www.reservaflow.app</a></p>
            </div>
          `,
        }
      ]);

      if (sendResult.error) {
        console.error('[Demo API] Email delivery failed', {
          provider: 'resend',
          statusCode: 'statusCode' in sendResult.error ? sendResult.error.statusCode : 'unknown',
        });
        return NextResponse.json(
          {
            success: false,
            error: 'No se pudo enviar el correo de notificación. Por favor intenta de nuevo o contáctanos directamente.',
          },
          { status: 502 }
        );
      }
    } else {
      if (isProduction) {
        return NextResponse.json(
          {
            success: false,
            error: 'El servicio de envío de solicitudes no está configurado actualmente en producción.',
          },
          { status: 503 }
        );
      }

      // Development mock logging without outputting sensitive raw emails/phones
      console.log(`[Dev Mock Demo Request] Business: "${cleanNombreNegocio}" (${cleanTipoNegocio}), Team: ${cleanNumeroColaboradores}`);
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Recibimos tu solicitud. Nos pondremos en contacto contigo para coordinar una demostración de ReservaFlow.',
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    const errorType = err instanceof Error ? err.name : 'UnknownError';
    console.error('[Demo API] Unexpected processing error', { errorType });
    return NextResponse.json(
      {
        success: false,
        error: 'Ocurrió un error al enviar tu solicitud. Intenta nuevamente o contáctanos directamente.',
      },
      { status: 500 }
    );
  }
}
