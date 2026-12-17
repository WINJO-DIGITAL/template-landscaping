/**
 * WINJO Digital — enquiry endpoint (Vercel Serverless Function, zero dependencies)
 *
 * Receives the estimator form as JSON and emails it with Resend.
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY     Resend API key
 *   ENQUIRY_TO_EMAIL   Where leads are delivered (comma-separate for several addresses)
 *   ENQUIRY_FROM_EMAIL Optional. Sender, e.g. "Website <enquiries@yourdomain>" on a domain verified in Resend.
 *                      Defaults to "Website Enquiries <beth.t@example.com>".
 *
 * If RESEND_API_KEY or ENQUIRY_TO_EMAIL is missing, it runs in demo mode and returns
 * HTTP 200 { ok: true, mode: "demo" } without sending anything.
 */
"use strict";

const MAX = { name: 100, phone: 40, postcode: 12, short: 120, notes: 2000 };

function clean(v, max) {
  return String(v == null ? "" : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function parseBody(req) {
  let b = req.body;
  if (b == null) return {};
  if (typeof b === "string") {
    try { return JSON.parse(b); } catch (_) { return Object.fromEntries(new URLSearchParams(b)); }
  }
  return typeof b === "object" ? b : {};
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const body = parseBody(req);

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (clean(body._hp, 200)) {
    return res.status(200).json({ ok: true, mode: "ignored" });
  }

  const lead = {
    name: clean(body.name, MAX.name),
    phone: clean(body.phone, MAX.phone),
    postcode: clean(body.postcode, MAX.postcode).toUpperCase(),
    timeframe: clean(body.timeframe, MAX.short),
    notes: clean(body.notes, MAX.notes),
    projectType: clean(body.projectType, MAX.short),
    area: clean(body.area, MAX.short),
    access: clean(body.access, MAX.short),
    sitePrep: clean(body.sitePrep, MAX.short),
    business: clean(body.business, MAX.short),
    page: clean(body.page, 300)
  };

  const errors = [];
  if (lead.name.length < 2) errors.push("Please enter your name.");
  if (!/^[\d\s+()-]{7,}$/.test(lead.phone)) errors.push("Please enter a valid phone number.");
  if (errors.length) return res.status(400).json({ ok: false, errors });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !to) {
    return res.status(200).json({
      ok: true,
      mode: "demo",
      message: "Enquiry received in demo mode. Set RESEND_API_KEY and ENQUIRY_TO_EMAIL to deliver leads by email."
    });
  }

  const rows = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Postcode", lead.postcode],
    ["Project", lead.projectType],
    ["Approx. area", lead.area],
    ["Access", lead.access],
    ["Site prep", lead.sitePrep],
    ["Timeframe", lead.timeframe],
    ["Notes", lead.notes]
  ].filter((r) => r[1]);

  const html =
    '<div style="font-family:Arial,Helvetica,sans-serif;color:#1E2A23;max-width:560px">' +
    '<div style="background:#1B3B2B;color:#fff;padding:18px 22px;border-radius:12px 12px 0 0">' +
    '<h2 style="margin:0;font-size:20px">New garden survey request</h2>' +
    (lead.business ? '<p style="margin:4px 0 0;color:#E9D3B0;font-size:14px">' + esc(lead.business) + "</p>" : "") +
    "</div>" +
    '<table style="width:100%;border-collapse:collapse;border:1px solid #E3DED1;border-top:0">' +
    rows.map((r, i) =>
      '<tr style="background:' + (i % 2 ? "#F7F5EF" : "#fff") + '">' +
      '<td style="padding:10px 14px;font-weight:bold;width:34%;vertical-align:top">' + esc(r[0]) + "</td>" +
      '<td style="padding:10px 14px;vertical-align:top;white-space:pre-line">' + esc(r[1]) + "</td></tr>"
    ).join("") +
    "</table>" +
    '<p style="font-size:12px;color:#5C6A61;margin-top:14px">Call <a href="tel:' + esc(lead.phone.replace(/\s/g, "")) + '">' + esc(lead.phone) + "</a>" +
    (lead.page ? " · Sent from " + esc(lead.page) : "") + "</p></div>";

  const text = rows.map((r) => r[0] + ": " + r[1]).join("\n");

  try {
    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL || "Website Enquiries <beth.t@example.com>",
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        subject: "New garden survey request — " + lead.name + (lead.projectType ? " (" + lead.projectType + ")" : ""),
        html,
        text
      })
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      console.error("[enquiry] Resend error", resp.status, data && data.message);
      return res.status(502).json({ ok: false, error: "Could not send enquiry email" });
    }
    return res.status(200).json({ ok: true, mode: "sent", id: data.id });
  } catch (err) {
    console.error("[enquiry] send failed", err && err.message);
    return res.status(502).json({ ok: false, error: "Could not send enquiry email" });
  }
};
