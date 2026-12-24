import { formatDateTime, internationalDigits } from "./admin/format";
import { SITE_NAME, SITE_URL, absoluteUrl } from "./site";

/**
 * The branded "new booking / trip request" email the team receives.
 *
 * Email apps ignore most modern CSS, so this is deliberately old-fashioned
 * HTML: tables for layout, inline styles, and hex colors copied from the
 * tokens in app/globals.css. The <style> block only holds phone tweaks; the
 * email still reads well where it is stripped. Images load from the live site,
 * so they must stay in /public/Images/email.
 */

export type Notification = {
  table: "bookings" | "trip_requests";
  id: string;
  createdAt: string;
  kind: "booking" | "trip request" | "custom trip";
  name: string;
  phone: string;
  email: string;
  tour: string;
  dates: string;
  travelers: string;
  message: string;
  /** Answers only some forms ask for, e.g. budget or pace. */
  extra?: [label: string, value: string][];
};

const COLOR = {
  cream: "#f6f1e7",
  card: "#ffffff",
  forest: "#14231f",
  green: "#1f6a4c",
  gold: "#c9a15a",
  /** The gold token is too pale to read as small text on white. */
  goldText: "#86652a",
  muted: "#6b7671",
  line: "#e6dfd0",
};
const SERIF = "Fraunces,Georgia,'Times New Roman',serif";
const SANS = "'Work Sans',Arial,Helvetica,sans-serif";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const multiline = (value: string) => escapeHtml(value).replace(/\r\n|\r|\n/g, "<br>");

function sectionLabel(text: string): string {
  return `<p style="margin:0 0 8px;font:bold 12px/16px ${SANS};color:${COLOR.goldText}">${text}</p>`;
}

function detailRows(rows: [string, string][]): string {
  return rows
    .map(
      ([label, value]) => `<tr>
<td class="label" width="130" style="padding:11px 16px 11px 0;border-top:1px solid ${COLOR.line};font:14px/21px ${SANS};color:${COLOR.muted};vertical-align:top">${escapeHtml(label)}</td>
<td style="padding:11px 0;border-top:1px solid ${COLOR.line};font:bold 15px/21px ${SANS};color:${COLOR.forest};vertical-align:top;word-break:break-word">${multiline(value)}</td>
</tr>`
    )
    .join("\n");
}

function button(label: string, href: string, primary: boolean): string {
  const background = primary ? COLOR.green : COLOR.card;
  const color = primary ? "#ffffff" : COLOR.green;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td align="center" bgcolor="${background}" style="border:1px solid ${COLOR.green};border-radius:8px;background:${background}"><a href="${escapeHtml(href)}" style="display:block;padding:13px 10px;font:bold 15px/20px ${SANS};color:${color};text-decoration:none">${label}</a></td>
</tr></table>`;
}

export function buildNotificationEmail(item: Notification) {
  const title = `New ${item.kind}`;
  // The name also goes in the subject, which is one line: drop any line breaks or control characters.
  const name = item.name.replace(/[\p{Cc}\s]+/gu, " ").trim();
  const submitted = `${formatDateTime(item.createdAt)} (Pakistan time)`;
  const trip: [string, string][] = [
    ["Dates", item.dates],
    ["Travelers", item.travelers],
    ...(item.extra ?? []),
  ];

  const adminPath = item.table === "bookings" ? "/admin/bookings" : "/admin/trip-requests";
  const adminUrl = absoluteUrl(`${adminPath}/${item.id}`);
  const digits = internationalDigits(item.phone);
  const callUrl = `tel:+${digits}`;
  const whatsappUrl = `https://wa.me/${digits}`;
  const contactLink = `font:15px/24px ${SANS};color:${COLOR.green};text-decoration:underline;word-break:break-word`;

  // Everything in `item` may come from a visitor, so all of it is escaped.
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(title)}</title>
<style>
@media (max-width:480px) {
  .outer { padding:0 !important; }
  .card { border-radius:0 !important; }
  .pad { padding-left:20px !important; padding-right:20px !important; }
  .title { font-size:26px !important; line-height:32px !important; }
  .label { width:92px !important; }
  .stack { display:block !important; width:100% !important; padding:0 0 10px !important; box-sizing:border-box; }
}
</style>
</head>
<body style="margin:0;padding:0;background:${COLOR.cream}">
<div style="display:none;max-height:0;overflow:hidden">${escapeHtml(`${item.tour}, ${item.dates}. Travelers: ${item.travelers}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLOR.cream}" style="background:${COLOR.cream}">
<tr><td class="outer" align="center" style="padding:28px 12px">
<table role="presentation" class="card" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLOR.card}" style="width:100%;max-width:600px;background:${COLOR.card};border-radius:12px;overflow:hidden">

<tr><td align="center" bgcolor="${COLOR.forest}" style="padding:18px 24px;background:${COLOR.forest}"><a href="${escapeHtml(SITE_URL)}" style="text-decoration:none"><img src="${escapeHtml(absoluteUrl("/Images/email/logo.png"))}" width="150" height="63" alt="${escapeHtml(SITE_NAME)}" style="display:block;border:0;font:bold 22px/63px ${SERIF};color:${COLOR.gold}"></a></td></tr>
<tr><td bgcolor="${COLOR.forest}" style="background:${COLOR.forest};font-size:0;line-height:0"><img src="${escapeHtml(absoluteUrl("/Images/email/header.jpg"))}" width="600" alt="" style="display:block;width:100%;height:auto;border:0"></td></tr>

<tr><td class="pad" style="padding:30px 36px 0">
<h1 class="title" style="margin:0;font:bold 30px/36px ${SERIF};color:${COLOR.forest};word-break:break-word">${escapeHtml(title)} from ${escapeHtml(name)}</h1>
<p style="margin:8px 0 0;font:14px/21px ${SANS};color:${COLOR.muted}">Received ${escapeHtml(submitted)}</p>
</td></tr>

<tr><td class="pad" style="padding:24px 36px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td class="stack" width="34%" style="padding:0 8px 0 0">${button("Open in admin", adminUrl, true)}</td>
<td class="stack" width="33%" style="padding:0 4px">${button("WhatsApp", whatsappUrl, false)}</td>
<td class="stack" width="33%" style="padding:0 0 0 8px">${button("Call", callUrl, false)}</td>
</tr></table>
</td></tr>

<tr><td class="pad" style="padding:28px 36px 0">
${sectionLabel(item.table === "bookings" ? "Tour" : "Destinations")}
<p style="margin:0 0 14px;font:bold 21px/28px ${SERIF};color:${COLOR.forest};word-break:break-word">${escapeHtml(item.tour)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-bottom:1px solid ${COLOR.line}">
${detailRows(trip)}
</table>
</td></tr>

<tr><td class="pad" style="padding:26px 36px 0">
${sectionLabel("Contact")}
<a href="${escapeHtml(callUrl)}" style="${contactLink}">${escapeHtml(item.phone)}</a><br>
<a href="${escapeHtml(`mailto:${encodeURIComponent(item.email).replace("%40", "@")}`)}" style="${contactLink}">${escapeHtml(item.email)}</a>
</td></tr>

<tr><td class="pad" style="padding:26px 36px 34px">
${sectionLabel("Message")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td bgcolor="${COLOR.cream}" style="padding:16px 18px;background:${COLOR.cream};border-radius:8px;font:15px/23px ${SANS};color:${item.message ? COLOR.forest : COLOR.muted};word-break:break-word">${item.message ? multiline(item.message) : "No message"}</td>
</tr></table>
</td></tr>

<tr><td class="pad" align="center" bgcolor="${COLOR.forest}" style="padding:20px 36px;background:${COLOR.forest};font:13px/20px ${SANS};color:#d9d3c5">Reply to this email to write to ${escapeHtml(name)} directly.</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    `${title} from ${name}`,
    "",
    ...[
      [item.table === "bookings" ? "Tour" : "Destinations", item.tour],
      ...trip,
      ["Phone", item.phone],
      ["Email", item.email],
      ["Message", item.message || "No message"],
      ["Received", submitted],
      ["Open in admin", adminUrl],
      ["WhatsApp", whatsappUrl],
    ].map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  return { subject: `${title}: ${name}`, html, text, reply_to: item.email };
}
