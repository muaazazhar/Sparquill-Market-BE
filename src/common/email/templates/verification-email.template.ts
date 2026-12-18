export interface VerificationEmailTemplateParams {
  appName: string;
  code: string;
  expiryMinutes: number;
  supportEmail?: string;
}

const COLORS = {
  primary: '#0F7A5F',
  ink: '#16191D',
  muted: '#5F6368',
  bg: '#F7F6F2',
  card: '#FFFFFF',
  border: '#E3E1DB',
};

export function buildVerificationEmailHtml(
  params: VerificationEmailTemplateParams,
): string {
  const {
    appName,
    code,
    expiryMinutes,
    supportEmail = 'admin@sparquill.com',
  } = params;
  const year = new Date().getFullYear();
  const digits = code.split('').join(' ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verify your email</title>
</head>
<body style="margin:0;padding:0;background:${COLORS.bg};">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${COLORS.bg};padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;background:${COLORS.card};border:1px solid ${COLORS.border};border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:28px 32px 12px;border-bottom:1px solid ${COLORS.border};">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="width:36px;height:36px;border-radius:10px;background:${COLORS.primary};color:#fff;font-family:Host Grotesk,Arial,sans-serif;font-weight:700;font-size:14px;text-align:center;line-height:36px;">
                    S
                  </td>
                  <td style="padding-left:12px;font-family:Host Grotesk,Arial,sans-serif;font-size:20px;font-weight:700;color:${COLORS.ink};letter-spacing:-0.02em;">
                    ${escapeHtml(appName)}
                  </td>
                </tr>
              </table>
              <p style="margin:6px 0 0;font-family:Host Grotesk,Segoe UI,Arial,sans-serif;font-size:13px;color:${COLORS.muted};">
                Everyday shopping from your phone
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px 32px;font-family:Host Grotesk,Segoe UI,Arial,sans-serif;color:${COLORS.ink};">
              <h1 style="margin:0 0 12px;font-family:Host Grotesk,Arial,sans-serif;font-size:22px;line-height:1.25;font-weight:700;letter-spacing:-0.02em;color:${COLORS.ink};">
                Verify your email
              </h1>
              <p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:${COLORS.ink};">
                Hello,
              </p>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:${COLORS.muted};">
                Thanks for joining ${escapeHtml(appName)}. Enter this verification code in the app to activate your account.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 24px 0;">
                <tr>
                  <td align="center" style="background:${COLORS.bg};border:1px solid ${COLORS.border};border-radius:12px;padding:24px 16px;">
                    <p style="margin:0 0 8px 0;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1.2px;color:${COLORS.primary};">Your verification code</p>
                    <p style="margin:0;font-size:36px;font-weight:700;letter-spacing:${digits.length > 7 ? '6px' : '10px'};color:${COLORS.ink};font-family:Atkinson Hyperlegible Mono,SFMono-Regular,Menlo,Monaco,Consolas,monospace;">${escapeHtml(code)}</p>
                  </td>
                </tr>
              </table>
              <p style="margin:0;font-size:13px;line-height:1.5;color:${COLORS.muted};">
                This code expires in <strong style="color:${COLORS.ink};">${expiryMinutes} minutes</strong>. If you did not create an account, you can ignore this email.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px;background:${COLORS.bg};border-top:1px solid ${COLORS.border};">
              <p style="margin:0;font-family:Host Grotesk,Segoe UI,Arial,sans-serif;font-size:12px;line-height:1.6;color:${COLORS.muted};">
                Need help? Contact
                <a href="mailto:${escapeHtml(supportEmail)}" style="color:${COLORS.primary};text-decoration:none;">${escapeHtml(supportEmail)}</a>
                <br />
                © ${year} Sparquill · ${escapeHtml(appName)}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildVerificationEmailText(
  params: VerificationEmailTemplateParams,
): string {
  const { appName, code, expiryMinutes } = params;
  return [
    `${appName} - Email Verification`,
    '',
    'Hello,',
    '',
    'Thanks for signing up! Use the verification code below in the app:',
    '',
    `Code: ${code}`,
    '',
    `This code expires in ${expiryMinutes} minutes.`,
    '',
    "If you didn't create an account, you can ignore this email.",
  ].join('\n');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
