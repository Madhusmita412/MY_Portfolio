import type { ContactInput } from "@/lib/validation";

export function contactEmailTemplate(input: ContactInput) {
  const submittedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata"
  });

  return `
    <div style="font-family:Inter,Arial,sans-serif;background:#07111f;padding:32px;color:#e5eefb">
      <div style="max-width:640px;margin:0 auto;background:#0b1627;border:1px solid #1f3148;border-radius:18px;overflow:hidden">
        <div style="padding:28px 32px;border-bottom:1px solid #1f3148">
          <p style="margin:0 0 8px;color:#67e8f9;font-size:13px;letter-spacing:.08em;text-transform:uppercase">New portfolio inquiry</p>
          <h1 style="margin:0;font-size:26px;line-height:1.2;color:#ffffff">${escapeHtml(input.subject)}</h1>
        </div>
        <div style="padding:32px">
          <p style="margin:0 0 22px;color:#b6c5d8">A visitor submitted the contact form on your portfolio.</p>
          <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
            <tr><td style="padding:10px 0;color:#8ea3bb">Name</td><td style="padding:10px 0;color:#fff;text-align:right">${escapeHtml(input.name)}</td></tr>
            <tr><td style="padding:10px 0;color:#8ea3bb">Email</td><td style="padding:10px 0;color:#fff;text-align:right">${escapeHtml(input.email)}</td></tr>
            <tr><td style="padding:10px 0;color:#8ea3bb">Submitted</td><td style="padding:10px 0;color:#fff;text-align:right">${submittedAt}</td></tr>
          </table>
          <div style="background:#08111f;border:1px solid #22354f;border-radius:14px;padding:20px;color:#dbeafe;line-height:1.7;white-space:pre-wrap">${escapeHtml(input.message)}</div>
          <p style="margin:24px 0 0;color:#8ea3bb;font-size:13px">Reply directly to ${escapeHtml(input.email)} to continue the conversation.</p>
        </div>
      </div>
    </div>
  `;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
