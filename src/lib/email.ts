const RESEND_API_URL = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = 'Greta Studio <support@gretastudio.app>';
const SUPPORT_REPLY_TO = 'support@gretastudio.app';

export interface SendLicenseEmailParams {
  toEmail: string;
  customerName: string | null;
  licenseKey: string;
  plan: 'pro' | 'studio';
  maxSeats: number;
  locale?: 'es' | 'en';
}

export interface SendLicenseEmailResult {
  sent: boolean;
  skipped?: boolean;
  emailId?: string;
  error?: string;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildLicenseEmailContent(params: SendLicenseEmailParams): {
  subject: string;
  html: string;
  text: string;
} {
  const isEs = params.locale === 'es';
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://gretastudio.app'
  ).replace(/\/$/, '');
  const logoUrl = `${siteUrl}/images/gretastudio_app_icon.png`;
  const windowsDownloadUrl = `${siteUrl}/api/download?platform=windows`;
  const macDownloadUrl = `${siteUrl}/api/download?platform=mac`;

  const planTitle =
    params.plan === 'studio' ? 'Greta Studio Pack' : 'Greta Studio Pro';
  const rawName = params.customerName?.trim();
  const greetingName = rawName ? escapeHtml(rawName) : isEs ? 'fotógrafo' : 'there';
  const safeKey = escapeHtml(params.licenseKey);

  const copy = isEs
    ? {
        subject: `Tu Clave de Licencia de ${planTitle} (${params.licenseKey})`,
        eyebrow: 'GRETA STUDIO · ENTREGA DE LICENCIA',
        title: `¡Bienvenido a ${planTitle}!`,
        intro: `Hola ${greetingName}, gracias por confiar en Greta Studio. Tu licencia perpetua ya está activa y lista para desbloquear exportaciones por lote ilimitadas.`,
        keyLabel: 'Tu Clave de Activación',
        seatsPrefix: 'Incluye hasta',
        seatsHighlight: `${params.maxSeats} computadoras activas`,
        seatsSuffix: '(Windows y macOS)',
        step1Title: '1. Descarga Greta Studio',
        winBtn: 'Descargar para Windows',
        macBtn: 'Descargar para macOS',
        step2Title: '2. Actívala en 30 segundos',
        step2List: [
          'Instala y abre <strong>Greta Studio</strong> en tu computadora.',
          'Haz clic en el botón de <strong>Licencia</strong> en la barra superior.',
          `Pega <code style="color:#FDBA74;font-family:ui-monospace,monospace;">${safeKey}</code> y presiona <strong>Activar Licencia</strong>.`,
        ],
        installNoteLabel: 'Nota de primera instalación:',
        installNoteBody:
          'Si aparece Windows SmartScreen, haz clic en <em>Más información &rarr; Ejecutar de todas formas</em>. En macOS, haz clic derecho en la app y selecciona <em>Abrir</em>.',
        supportPrefix: '¿Necesitas ayuda con tu licencia o equipos? Responde a este correo o escríbenos a',
        textGreeting: `Hola ${rawName || 'fotógrafo'},`,
        textThanks: `¡Gracias por adquirir ${planTitle}! Tu licencia perpetua ya está lista.`,
        textKeyLabel: 'TU CLAVE DE ACTIVACIÓN:',
        textSeats: `(Válida hasta para ${params.maxSeats} computadoras en Windows y macOS)`,
        textStepsHeader: 'CÓMO ACTIVARLA EN 30 SEGUNDOS:',
        textStep1: '1. Descarga Greta Studio:',
        textStep2: '2. Abre Greta Studio y haz clic en el botón de Licencia en la barra superior.',
        textStep3: `3. Pega tu clave (${params.licenseKey}) y presiona "Activar Licencia".`,
        textTip:
          'Nota de primera instalación: En Windows SmartScreen, haz clic en "Más información" -> "Ejecutar de todas formas". En macOS, haz clic derecho en la app -> "Abrir".',
        textHelp: `¿Necesitas ayuda? Responde a este correo o escribe a ${SUPPORT_REPLY_TO}.`,
      }
    : {
        subject: `Your ${planTitle} License Key (${params.licenseKey})`,
        eyebrow: 'GRETA STUDIO · LICENSE DELIVERY',
        title: `Welcome to ${planTitle}!`,
        intro: `Hi ${greetingName}, thank you for supporting Greta Studio. Your perpetual lifetime license is active and ready to unlock unlimited batch exports.`,
        keyLabel: 'Your Activation Key',
        seatsPrefix: 'Includes up to',
        seatsHighlight: `${params.maxSeats} active computers`,
        seatsSuffix: '(Windows & macOS)',
        step1Title: '1. Download Greta Studio',
        winBtn: 'Download for Windows',
        macBtn: 'Download for macOS',
        step2Title: '2. Activate in 30 Seconds',
        step2List: [
          'Install and open <strong>Greta Studio</strong> on your computer.',
          'Click the <strong>License</strong> badge in the top header bar.',
          `Paste <code style="color:#FDBA74;font-family:ui-monospace,monospace;">${safeKey}</code> and click <strong>Activate License</strong>.`,
        ],
        installNoteLabel: 'First-time install note:',
        installNoteBody:
          'If Windows SmartScreen appears, click <em>More info &rarr; Run anyway</em>. On macOS, right-click the app and choose <em>Open</em>.',
        supportPrefix: 'Need help with your license or devices? Reply to this email or write to',
        textGreeting: `Hi ${rawName || 'there'},`,
        textThanks: `Thank you for purchasing ${planTitle}! Your perpetual lifetime license is ready.`,
        textKeyLabel: 'YOUR ACTIVATION KEY:',
        textSeats: `(Valid for up to ${params.maxSeats} computers on Windows & macOS)`,
        textStepsHeader: 'HOW TO ACTIVATE IN 30 SECONDS:',
        textStep1: '1. Download Greta Studio:',
        textStep2: '2. Open Greta Studio and click the License badge in the top bar.',
        textStep3: `3. Paste your key (${params.licenseKey}) and click "Activate License".`,
        textTip:
          'First-time install tip: On Windows SmartScreen, click "More info" -> "Run anyway". On macOS, right-click Greta Studio -> "Open".',
        textHelp: `Need help? Reply directly to this email or contact ${SUPPORT_REPLY_TO}.`,
      };

  const text = [
    copy.textGreeting,
    '',
    copy.textThanks,
    '',
    copy.textKeyLabel,
    params.licenseKey,
    copy.textSeats,
    '',
    copy.textStepsHeader,
    copy.textStep1,
    `   - Windows (64-bit .exe): ${windowsDownloadUrl}`,
    `   - macOS (.dmg Universal): ${macDownloadUrl}`,
    copy.textStep2,
    copy.textStep3,
    '',
    copy.textTip,
    '',
    copy.textHelp,
    '',
    '— Greta Studio by Covado',
    siteUrl,
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="${isEs ? 'es' : 'en'}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(copy.subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0D0E11;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#F3F4F6;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0D0E11;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#15171C;border:1px solid #2A2E39;border-radius:16px;padding:32px 28px;">
            <tr>
              <td>
                <!-- Brand Header -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;padding-bottom:18px;border-bottom:1px solid #2A2E39;">
                  <tr>
                    <td width="40" valign="middle">
                      <img src="${logoUrl}" alt="Greta Studio" width="36" height="36" style="display:block;width:36px;height:36px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);" />
                    </td>
                    <td valign="middle" style="padding-left:12px;">
                      <div style="font-size:15px;font-weight:700;color:#F3F4F6;line-height:1.2;">Greta Studio</div>
                      <div style="font-size:11px;color:#9CA3AF;line-height:1.3;">by Covado</div>
                    </td>
                  </tr>
                </table>

                <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;color:#FB923C;text-transform:uppercase;">
                  ${escapeHtml(copy.eyebrow)}
                </div>
                <h1 style="margin:10px 0 0;font-size:24px;line-height:1.25;font-weight:800;color:#F3F4F6;">
                  ${escapeHtml(copy.title)}
                </h1>
                <p style="margin:14px 0 0;font-size:14px;line-height:1.6;color:#D1D5DB;">
                  ${copy.intro}
                </p>

                <!-- License Key Card -->
                <div style="margin:24px 0;padding:20px;background-color:#0D0E11;border:1px solid rgba(249,115,22,0.35);border-radius:12px;text-align:center;">
                  <div style="font-size:11px;font-weight:600;letter-spacing:0.08em;color:#9CA3AF;text-transform:uppercase;">
                    ${escapeHtml(copy.keyLabel)}
                  </div>
                  <div style="margin:10px 0 8px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:20px;font-weight:700;letter-spacing:0.08em;color:#FDBA74;">
                    ${safeKey}
                  </div>
                  <div style="font-size:12px;color:#9CA3AF;">
                    ${copy.seatsPrefix} <strong style="color:#F3F4F6;">${escapeHtml(copy.seatsHighlight)}</strong> ${escapeHtml(copy.seatsSuffix)}
                  </div>
                </div>

                <!-- Download Buttons -->
                <div style="margin:24px 0 8px;font-size:12px;font-weight:700;letter-spacing:0.06em;color:#9CA3AF;text-transform:uppercase;">
                  ${escapeHtml(copy.step1Title)}
                </div>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;">
                  <tr>
                    <td style="padding-right:6px;" width="50%">
                      <a href="${windowsDownloadUrl}" style="display:block;text-align:center;background-color:#F97316;color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:600;padding:12px 14px;border-radius:8px;">
                        ${escapeHtml(copy.winBtn)}
                      </a>
                    </td>
                    <td style="padding-left:6px;" width="50%">
                      <a href="${macDownloadUrl}" style="display:block;text-align:center;background-color:#1E2128;border:1px solid #2A2E39;color:#F3F4F6;text-decoration:none;font-size:13px;font-weight:600;padding:11px 14px;border-radius:8px;">
                        ${escapeHtml(copy.macBtn)}
                      </a>
                    </td>
                  </tr>
                </table>

                <!-- Steps -->
                <div style="padding:18px;background-color:#1A1D24;border:1px solid #2A2E39;border-radius:12px;">
                  <div style="font-size:12px;font-weight:700;letter-spacing:0.06em;color:#F3F4F6;text-transform:uppercase;margin-bottom:10px;">
                    ${escapeHtml(copy.step2Title)}
                  </div>
                  <ol style="margin:0;padding-left:18px;font-size:13px;line-height:1.65;color:#D1D5DB;">
                    <li>${copy.step2List[0]}</li>
                    <li>${copy.step2List[1]}</li>
                    <li>${copy.step2List[2]}</li>
                  </ol>
                </div>

                <p style="margin:18px 0 0;font-size:12px;line-height:1.55;color:#9CA3AF;">
                  <strong style="color:#D1D5DB;">${escapeHtml(copy.installNoteLabel)}</strong> ${copy.installNoteBody}
                </p>

                <hr style="border:none;border-top:1px solid #2A2E39;margin:24px 0 16px;" />

                <p style="margin:0;font-size:12px;line-height:1.6;color:#9CA3AF;">
                  ${escapeHtml(copy.supportPrefix)}
                  <a href="mailto:${SUPPORT_REPLY_TO}" style="color:#FB923C;text-decoration:underline;">${SUPPORT_REPLY_TO}</a>.
                </p>
                <p style="margin:6px 0 0;font-size:11px;color:#6B7280;">
                  &copy; 2026 Greta Studio by Covado &middot; <a href="${siteUrl}" style="color:#9CA3AF;text-decoration:none;">gretastudio.app</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject: copy.subject, html, text };
}

/**
 * Sends the transactional license delivery email via Resend REST API.
 * Gracefully skips if `RESEND_API_KEY` is not yet configured.
 */
export async function sendLicenseDeliveryEmail(
  params: SendLicenseEmailParams
): Promise<SendLicenseEmailResult> {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    console.warn('RESEND_API_KEY is not configured; skipping license delivery email.');
    return { sent: false, skipped: true };
  }

  const fromEmail = (process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL).trim();
  const { subject, html, text } = buildLicenseEmailContent(params);

  try {
    const res = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [params.toEmail],
        reply_to: SUPPORT_REPLY_TO,
        subject,
        html,
        text,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      console.error(`Resend API error (${res.status}):`, errBody);
      return {
        sent: false,
        error: `Resend HTTP ${res.status}`,
      };
    }

    const data = (await res.json()) as { id?: string };
    return {
      sent: true,
      emailId: data.id,
    };
  } catch (err) {
    console.error('Resend network error:', err);
    return {
      sent: false,
      error: err instanceof Error ? err.message : 'Unknown email error',
    };
  }
}
