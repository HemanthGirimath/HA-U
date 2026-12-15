import { NextResponse } from "next/server";
import { google } from "googleapis";
import { Resend } from "resend";

interface QuotePayload {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  services?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeString(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function normalizeServices(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 20);
}

async function appendToGoogleSheet(row: string[]) {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  // Default to "A:F" so it appends to the first tab regardless of its name
  const range = process.env.GOOGLE_SHEET_RANGE || "A:F";

  if (!clientEmail || !privateKey || !spreadsheetId) {
    throw new Error("Missing Google Sheets environment variables");
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [row],
    },
  });
}

function buildConfirmationHtml(name: string, services: string[], company: string, message: string) {
  const safeName = escapeHtml(name);
  const safeCompany = company ? escapeHtml(company) : "";
  const safeMessage = message ? escapeHtml(message).replaceAll("\n", "<br />") : "";
  const serviceBadges =
    services.length > 0
      ? services
          .map(
            (service) =>
              `<span style="display:inline-block;margin:0 6px 6px 0;padding:6px 12px;border-radius:9999px;background-color:#ff5a1f;color:#121211;font-family:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;">${escapeHtml(service)}</span>`
          )
          .join("")
      : `<span style="display:inline-block;padding:6px 12px;border-radius:9999px;border:1px solid rgba(18,18,17,0.2);color:#57564f;font-family:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:500;letter-spacing:0.06em;text-transform:uppercase;">General Inquiry</span>`;

  return `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Handed over — Hand &amp; You</title>
    </head>
    <body style="margin:0;padding:0;background-color:#ece8df;color:#121211;font-family:'Archivo',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;-webkit-font-smoothing:antialiased;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#ece8df;padding:36px 16px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;background-color:#fffdf8;border-radius:24px;overflow:hidden;border:1px solid rgba(18,18,17,0.1);">
              <!-- Dark Hero Header -->
              <tr>
                <td style="background-color:#121211;padding:36px 32px 32px;color:#ece8df;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="font-family:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:500;letter-spacing:0.1em;text-transform:uppercase;color:#a9a79f;">
                        HA&amp;U &bull; HAND &amp; YOU
                      </td>
                      <td align="right">
                        <span style="display:inline-block;padding:4px 10px;border-radius:9999px;background-color:rgba(255,90,31,0.18);border:1px solid rgba(255,90,31,0.45);color:#ff5a1f;font-family:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;">
                          &#10003; Handed Over
                        </span>
                      </td>
                    </tr>
                  </table>
                  <h1 style="margin:24px 0 12px;font-size:32px;line-height:1.05;font-weight:700;letter-spacing:-0.02em;color:#ece8df;">
                    We&apos;ve got your note, <span style="font-family:'Instrument Serif',Georgia,serif;font-style:italic;font-weight:400;color:#ff5a1f;">${safeName}.</span>
                  </h1>
                  <p style="margin:0;font-size:15px;line-height:1.6;color:#a9a79f;">
                    Thanks for reaching out. No automated sales funnel, no generic pitch deck&mdash;a real person on our team is reviewing your brief and will reply within one working day.
                  </p>
                </td>
              </tr>

              <!-- Submission Summary -->
              <tr>
                <td style="padding:28px 32px 8px;">
                  <p style="margin:0 0 14px;font-family:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#57564f;">
                    What you handed over
                  </p>
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f6f3ec;border-radius:16px;border:1px solid rgba(18,18,17,0.08);">
                    <tr>
                      <td style="padding:20px;">
                        <p style="margin:0 0 8px;font-family:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:#57564f;">
                          Services
                        </p>
                        <div style="margin:0 0 ${safeCompany || safeMessage ? "16px" : "0"};">
                          ${serviceBadges}
                        </div>
                        ${
                          safeCompany
                            ? `<p style="margin:0 0 4px;font-family:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:#57564f;">Company / Brand</p>
                               <p style="margin:0 0 ${safeMessage ? "16px" : "0"};font-size:15px;font-weight:600;color:#121211;">${safeCompany}</p>`
                            : ""
                        }
                        ${
                          safeMessage
                            ? `<p style="margin:0 0 4px;font-family:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:#57564f;">Project Details</p>
                               <p style="margin:0;font-size:14px;line-height:1.6;color:#1b1b19;">${safeMessage}</p>`
                            : ""
                        }
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- What Happens Next -->
              <tr>
                <td style="padding:24px 32px 28px;">
                  <p style="margin:0 0 14px;font-family:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#57564f;">
                    What happens next
                  </p>
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.5;color:#1b1b19;">
                    <tr>
                      <td width="28" valign="top" style="padding:0 0 10px;font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:600;color:#ff5a1f;">01</td>
                      <td style="padding:0 0 10px;">We review your goals, scope, and timeline.</td>
                    </tr>
                    <tr>
                      <td width="28" valign="top" style="padding:0 0 10px;font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:600;color:#ff5a1f;">02</td>
                      <td style="padding:0 0 10px;">We reply within <strong>1 working day</strong> with clear next steps or a quick call link.</td>
                    </tr>
                    <tr>
                      <td width="28" valign="top" style="font-family:'IBM Plex Mono',ui-monospace,monospace;font-weight:600;color:#ff5a1f;">03</td>
                      <td>Want to add links, decks, or extra context? Just hit reply to this email.</td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="padding:20px 32px;background-color:#f6f3ec;border-top:1px solid rgba(18,18,17,0.08);">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="font-size:13px;font-weight:600;color:#121211;">
                        Hand &amp; You
                        <span style="font-weight:400;color:#57564f;"> &mdash; hello@handyou.in</span>
                      </td>
                      <td align="right">
                        <a href="https://handyou.in" style="font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:#ff5a1f;text-decoration:none;font-weight:600;">
                          handyou.in &rarr;
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td colspan="2" style="padding-top:12px;font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:11px;letter-spacing:0.04em;color:#57564f;">
                        <a href="https://www.instagram.com/handyouofficial" style="color:#57564f;text-decoration:none;">Instagram</a>
                        &nbsp;&bull;&nbsp;
                        <a href="https://www.facebook.com/share/1A4phj3xCD/" style="color:#57564f;text-decoration:none;">Facebook</a>
                        &nbsp;&bull;&nbsp;
                        <a href="https://x.com/HandYouOfficial" style="color:#57564f;text-decoration:none;">X</a>
                        &nbsp;&bull;&nbsp;
                        <a href="https://www.linkedin.com/company/handyou/" style="color:#57564f;text-decoration:none;">LinkedIn</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
  `;
}

function buildTeamNotificationHtml(
  name: string,
  email: string,
  company: string,
  services: string[],
  message: string,
  submittedAt: string
) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = company ? escapeHtml(company) : "—";
  const safeServices = services.length > 0 ? escapeHtml(services.join(", ")) : "None selected";
  const safeMessage = message ? escapeHtml(message).replaceAll("\n", "<br />") : "—";

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #111111; line-height: 1.6;">
      <h2 style="font-size: 20px; margin: 0 0 16px;">New quote request from ${safeName}</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; color: #666; width: 120px;">Name</td><td style="padding: 8px 0;"><strong>${safeName}</strong></td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Email</td><td style="padding: 8px 0;"><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Company</td><td style="padding: 8px 0;">${safeCompany}</td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Services</td><td style="padding: 8px 0;">${safeServices}</td></tr>
        <tr><td style="padding: 8px 0; color: #666; vertical-align: top;">Message</td><td style="padding: 8px 0;">${safeMessage}</td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Submitted</td><td style="padding: 8px 0;">${escapeHtml(submittedAt)}</td></tr>
      </table>
    </div>
  `;
}

export async function POST(request: Request) {
  let body: QuotePayload;
  try {
    body = (await request.json()) as QuotePayload;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot check: silently accept bot submissions without processing
  const honeypot = normalizeString(body.website, 200);
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  const name = normalizeString(body.name, 120);
  const email = normalizeString(body.email, 254);
  const company = normalizeString(body.company, 160);
  const services = normalizeServices(body.services);
  const message = normalizeString(body.message, 4000);

  if (!name) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.error("Missing RESEND_API_KEY environment variable");
    return NextResponse.json(
      { error: "Email service is not configured yet. Please reach us at hello@handyou.in." },
      { status: 500 }
    );
  }

  const rawFromEmail = process.env.RESEND_FROM_EMAIL || "Hand & You <hello@handyou.in>";
  const rawNotifyEmail = process.env.QUOTE_NOTIFY_EMAIL || "hello@handyou.in";
  const fromEmail = rawFromEmail.trim().replace(/^["']|["']$/g, "");
  const notifyEmail = rawNotifyEmail.trim().replace(/^["']|["']$/g, "");
  const submittedAt = new Date().toISOString();

  const resend = new Resend(resendApiKey);

  const [sheetResult, teamEmailResult, userEmailResult] = await Promise.allSettled([
    appendToGoogleSheet([
      submittedAt,
      name,
      email,
      company,
      services.join(", "),
      message,
    ]),
    resend.emails.send({
      from: fromEmail,
      to: [notifyEmail],
      replyTo: email,
      subject: `New quote request from ${name}${company ? ` (${company})` : ""}`,
      html: buildTeamNotificationHtml(name, email, company, services, message, submittedAt),
    }),
    resend.emails.send({
      from: fromEmail,
      to: [email],
      replyTo: notifyEmail,
      subject: "We received your inquiry — Hand & You",
      html: buildConfirmationHtml(name, services, company, message),
    }),
  ]);

  if (sheetResult.status === "rejected") {
    console.error("Failed to append quote to Google Sheet:", sheetResult.reason);
  }
  if (teamEmailResult.status === "rejected") {
    console.error("Failed to send team notification email:", teamEmailResult.reason);
  } else if (teamEmailResult.value.error) {
    console.error("Resend team email error:", teamEmailResult.value.error);
  }
  if (userEmailResult.status === "rejected") {
    console.error("Failed to send user confirmation email:", userEmailResult.reason);
  } else if (userEmailResult.value.error) {
    console.error("Resend confirmation email error:", userEmailResult.value.error);
  }

  const teamEmailFailed =
    teamEmailResult.status === "rejected" || Boolean(teamEmailResult.value.error);
  const sheetFailed = sheetResult.status === "rejected";

  if (sheetFailed && teamEmailFailed) {
    return NextResponse.json(
      { error: "Unable to send your request right now. Please email us at hello@handyou.in." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
