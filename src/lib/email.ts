const RESEND_API_URL = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = 'Greta Studio <support@gretastudio.app>';
const SUPPORT_REPLY_TO = 'support@gretastudio.app';

export interface SendLicenseEmailParams {
  toEmail: string;
  customerName: string | null;
  licenseKey: string;
  plan: 'pro' | 'studio';
  maxSeats: number;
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
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://gretastudio.app'
  ).replace(/\/$/, '');
  const logoUrl = `${siteUrl}/images/gretastudio_app_icon.png`;
  const windowsDownloadUrl = `${siteUrl}/api/download?platform=windows`;
  const macDownloadUrl = `${siteUrl}/api/download?platform=mac`;

  const planTitle =
    params.plan === 'studio' ? 'Greta Studio Pack' : 'Greta Studio Pro';
  const greetingName = params.customerName?.trim()
    ? escapeHtml(params.customerName.trim())
    : 'there';
  const safeKey = escapeHtml(params.licenseKey);

  const subject = `Your ${planTitle} License Key (${params.licenseKey})`;

  const text = [
    `Hi ${params.customerName?.trim() || 'there'},`,
    '',
    `Thank you for purchasing ${planTitle}! Your perpetual lifetime license is ready.`,
    '',
    `YOUR ACTIVATION KEY:`,
    `${params.licenseKey}`,
    `(Valid for up to ${params.maxSeats} computers on Windows & macOS)`,
    '',
    `HOW TO ACTIVATE IN 30 SECONDS:`,
    `1. Download Greta Studio:`,
    `   - Windows (64-bit .exe): ${windowsDownloadUrl}`,
    `   - macOS (.dmg Universal): ${macDownloadUrl}`,
    `2. Open Greta Studio and click the License badge in the top bar.`,
    `3. Paste your key (${params.licenseKey}) and click "Activate License".`,
    '',
    `First-time install tip: On Windows SmartScreen, click "More info" -> "Run anyway". On macOS, right-click Greta Studio -> "Open".`,
    '',
    `Need help? Reply directly to this email or contact ${SUPPORT_REPLY_TO}.`,
    '',
    `— Greta Studio by Covado`,
    siteUrl,
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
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
                  GRETA STUDIO &middot; LICENSE DELIVERY
                </div>
                <h1 style="margin:10px 0 0;font-size:24px;line-height:1.25;font-weight:800;color:#F3F4F6;">
                  Welcome to ${escapeHtml(planTitle)}!
                </h1>
                <p style="margin:14px 0 0;font-size:14px;line-height:1.6;color:#D1D5DB;">
                  Hi ${greetingName}, thank you for supporting Greta Studio. Your perpetual lifetime license is active and ready to unlock unlimited batch exports.
                </p>

                <!-- License Key Card -->
                <div style="margin:24px 0;padding:20px;background-color:#0D0E11;border:1px solid rgba(249,115,22,0.35);border-radius:12px;text-align:center;">
                  <div style="font-size:11px;font-weight:600;letter-spacing:0.08em;color:#9CA3AF;text-transform:uppercase;">
                    Your Activation Key
                  </div>
                  <div style="margin:10px 0 8px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:20px;font-weight:700;letter-spacing:0.08em;color:#FDBA74;">
                    ${safeKey}
                  </div>
                  <div style="font-size:12px;color:#9CA3AF;">
                    Includes up to <strong style="color:#F3F4F6;">${params.maxSeats} active computers</strong> (Windows &amp; macOS)
                  </div>
                </div>

                <!-- Download Buttons -->
                <div style="margin:24px 0 8px;font-size:12px;font-weight:700;letter-spacing:0.06em;color:#9CA3AF;text-transform:uppercase;">
                  1. Download Greta Studio
                </div>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;">
                  <tr>
                    <td style="padding-right:6px;" width="50%">
                      <a href="${windowsDownloadUrl}" style="display:block;text-align:center;background-color:#F97316;color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:600;padding:12px 14px;border-radius:8px;">
                        Download for Windows
                      </a>
                    </td>
                    <td style="padding-left:6px;" width="50%">
                      <a href="${macDownloadUrl}" style="display:block;text-align:center;background-color:#1E2128;border:1px solid #2A2E39;color:#F3F4F6;text-decoration:none;font-size:13px;font-weight:600;padding:11px 14px;border-radius:8px;">
                        Download for macOS
                      </a>
                    </td>
                  </tr>
                </table>

                <!-- Steps -->
                <div style="padding:18px;background-color:#1A1D24;border:1px solid #2A2E39;border-radius:12px;">
                  <div style="font-size:12px;font-weight:700;letter-spacing:0.06em;color:#F3F4F6;text-transform:uppercase;margin-bottom:10px;">
                    2. Activate in 30 Seconds
                  </div>
                  <ol style="margin:0;padding-left:18px;font-size:13px;line-height:1.65;color:#D1D5DB;">
                    <li>Install and open <strong>Greta Studio</strong> on your computer.</li>
                    <li>Click the <strong>License</strong> badge in the top header bar.</li>
                    <li>Paste <code style="color:#FDBA74;font-family:ui-monospace,monospace;">${safeKey}</code> and click <strong>Activate License</strong>.</li>
                  </ol>
                </div>

                <p style="margin:18px 0 0;font-size:12px;line-height:1.55;color:#9CA3AF;">
                  <strong style="color:#D1D5DB;">First-time install note:</strong> If Windows SmartScreen appears, click <em>More info &rarr; Run anyway</em>. On macOS, right-click the app and choose <em>Open</em>.
                </p>

                <hr style="border:none;border-top:1px solid #2A2E39;margin:24px 0 16px;" />

                <p style="margin:0;font-size:12px;line-height:1.6;color:#9CA3AF;">
                  Need help with your license or devices? Reply to this email or write to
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

  return { subject, html, text };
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
