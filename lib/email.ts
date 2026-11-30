import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';

const ses = new SESClient({
  region: process.env.AWS_REGION ?? 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});
const FROM_ADDR = process.env.EMAIL_FROM ?? process.env.CONTACT_FROM_EMAIL!;
const FROM = `Xgenious <${FROM_ADDR}>`;
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://xgenious.com';

export { BASE_URL };

export async function sendEmail(to: string, subject: string, html: string): Promise<void> {
  await ses.send(
    new SendEmailCommand({
      Source: FROM,
      Destination: { ToAddresses: [to] },
      Message: {
        Subject: { Data: subject, Charset: 'UTF-8' },
        Body: { Html: { Data: html, Charset: 'UTF-8' } },
      },
    }),
  );
}

// Shared branded shell for customer-facing transactional emails.
// Logo is the white wordmark, so it sits on the dark header band.
function transactionalEmailHtml(opts: {
  preheader: string;
  heading: string;
  intro: string;
  ctaLabel: string;
  link: string;
  footnote: string;
}): string {
  const href = opts.link.replace(/&/g, '&amp;');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${opts.heading}</title>
</head>
<body style="margin:0;padding:0;background:#F5F6F8;font-family:Helvetica,Arial,sans-serif;color:#0F1112">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">${opts.preheader}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F5F6F8">
    <tr><td align="center" style="padding:32px 16px">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden">
        <tr><td style="background:#0F1112;padding:24px 32px" align="left">
          <a href="${BASE_URL}" style="text-decoration:none">
            <img src="${BASE_URL}/xgenious-logo-footer.png" width="110" height="33" alt="Xgenious" style="display:block;border:0;outline:none;width:110px;height:auto">
          </a>
        </td></tr>
        <tr><td style="padding:36px 32px 8px 32px">
          <h1 style="margin:0 0 12px 0;font-size:24px;line-height:1.3;color:#0F1112">${opts.heading}</h1>
          <p style="margin:0;font-size:16px;line-height:1.6;color:#4b5563">${opts.intro}</p>
        </td></tr>
        <tr><td style="padding:24px 32px 8px 32px">
          <a href="${href}" style="display:inline-block;padding:14px 28px;background:#ec7161;color:#ffffff;text-decoration:none;border-radius:8px;font-size:16px;font-weight:600">${opts.ctaLabel}</a>
        </td></tr>
        <tr><td style="padding:16px 32px 8px 32px">
          <p style="margin:0;font-size:13px;line-height:1.5;color:#6b7280">If the button doesn't work, copy and paste this link into your browser:<br>
            <a href="${href}" style="color:#F26B4E;word-break:break-all">${href}</a></p>
        </td></tr>
        <tr><td style="padding:24px 32px 32px 32px">
          <p style="margin:0;font-size:13px;line-height:1.5;color:#9ca3af">${opts.footnote}</p>
        </td></tr>
        <tr><td style="background:#FFE8E1;padding:20px 32px;font-size:12px;line-height:1.6;color:#6b7280" align="center">
          <strong style="color:#0F1112">Xgenious</strong><br>
          <a href="${BASE_URL}" style="color:#F26B4E;text-decoration:none">xgenious.com</a> &middot;
          <a href="${BASE_URL}/contact" style="color:#F26B4E;text-decoration:none">Contact support</a>
        </td></tr>
      </table>
      <p style="margin:16px 0 0 0;font-size:12px;color:#9ca3af">You're receiving this because of activity on your Xgenious account.</p>
    </td></tr>
  </table>
</body>
</html>`;
}

export function verificationEmailHtml(link: string): string {
  return transactionalEmailHtml({
    preheader: 'Verify your email to finish setting up your Xgenious account.',
    heading: 'Verify your email',
    intro: 'Welcome to Xgenious! Confirm your email address to activate your account. This link expires in 24 hours.',
    ctaLabel: 'Verify email',
    link,
    footnote: "If you didn't create an account, you can safely ignore this email.",
  });
}

export function crashReportEmailHtml(data: {
  message?: string;
  stack?: string;
  url?: string;
  userAgent?: string;
  digest?: string;
  source?: string;
  type?: string;
  apiEndpoint?: string;
  operation?: string;
  httpStatus?: string;
  networkOnline?: string;
  connectionType?: string;
}): string {
  const ts = new Date().toUTCString();
  const row = (label: string, value: string | undefined, mono = false) =>
    value
      ? `<tr>
           <td style="padding:6px 12px;font-weight:600;color:#555;white-space:nowrap;vertical-align:top;border-bottom:1px solid #f0f0f0;width:140px">${label}</td>
           <td style="padding:6px 12px;color:#0F1112;word-break:break-word;border-bottom:1px solid #f0f0f0${mono ? ';font-family:monospace;font-size:13px' : ''}">${value}</td>
         </tr>`
      : '';

  const isApiCrash = !!(data.apiEndpoint || data.operation || data.httpStatus);
  const networkBadge = data.networkOnline === 'false'
    ? '<span style="background:#fee2e2;color:#b91c1c;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600">OFFLINE</span>'
    : data.networkOnline === 'true'
      ? '<span style="background:#dcfce7;color:#166534;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600">Online</span>'
      : '';

  const apiSection = isApiCrash ? `
    <div style="margin-top:16px">
      <div style="background:#1e3a5f;color:#fff;padding:10px 16px;border-radius:8px 8px 0 0;font-family:monospace;font-size:13px;font-weight:600">
        API Context
      </div>
      <table style="width:100%;border-collapse:collapse;background:#f0f7ff;border:1px solid #bfdbfe;border-top:none;border-radius:0 0 8px 8px">
        ${row('Endpoint', data.apiEndpoint, true)}
        ${row('Operation', data.operation)}
        ${row('HTTP Status', data.httpStatus ? `<span style="font-family:monospace;font-weight:700;color:${data.httpStatus.startsWith('2') ? '#166534' : '#b91c1c'}">${data.httpStatus}</span>` : data.httpStatus === undefined && data.type === 'API fetch failure' ? '<em style="color:#6b7280">None — network-level failure (DNS / connection refused / offline)</em>' : undefined)}
        ${row('Network', networkBadge || data.networkOnline)}
        ${row('Connection', data.connectionType)}
      </table>
    </div>` : '';

  return `
    <div style="font-family:monospace;max-width:700px;margin:0 auto;padding:24px">
      <div style="background:#ec7161;color:#fff;padding:16px 20px;border-radius:8px 8px 0 0">
        <strong style="font-size:16px">🚨 Xgenious Site Crash Report</strong>
        <div style="font-size:12px;opacity:0.85;margin-top:4px">${ts}</div>
      </div>
      <table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e5e7ec;border-top:none;border-radius:0 0 8px 8px">
        ${row('Type', data.type ?? 'React render error')}
        ${row('Page URL', data.url ? `<a href="${data.url}" style="color:#ec7161">${data.url}</a>` : undefined)}
        ${row('Error', data.message)}
        ${row('Digest', data.digest)}
        ${row('Source', data.source)}
        ${row('User Agent', data.userAgent)}
      </table>
      ${apiSection}
      ${data.stack ? `<pre style="margin-top:16px;padding:16px;background:#1e1e1e;color:#d4d4d4;border-radius:8px;font-size:12px;overflow-x:auto;white-space:pre-wrap;word-break:break-word">${data.stack.replace(/</g, '&lt;')}</pre>` : ''}
      <p style="margin-top:16px;font-size:12px;color:#9ca3af;font-family:sans-serif">Sent automatically by <a href="https://xgenious.com" style="color:#ec7161">xgenious.com</a> crash reporter.</p>
    </div>`;
}

export function resetEmailHtml(link: string): string {
  return transactionalEmailHtml({
    preheader: 'Reset your Xgenious password. This link expires in 1 hour.',
    heading: 'Reset your password',
    intro: 'We received a request to reset the password for your Xgenious account. Click the button below to choose a new one. This link expires in 1 hour.',
    ctaLabel: 'Reset password',
    link,
    footnote: "If you didn't request a password reset, you can safely ignore this email. Your password won't change.",
  });
}
