import webpush from "npm:web-push@3.6.7";
const pub = Deno.env.get("VAPID_PUBLIC")!;
const priv = Deno.env.get("VAPID_PRIVATE")!;
webpush.setVapidDetails("mailto:mosabbir.design@gmail.com", pub, priv);
Deno.serve(async (req) => {
  const { title, body, url } = await req.json().catch(() => ({}));
  const sbUrl = Deno.env.get("SUPABASE_URL")!;
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const res = await fetch(sbUrl + "/rest/v1/announcements?select=body&title=eq.__sub__", { headers: { apikey: key, Authorization: "Bearer " + key } });
  const rows = await res.json();
  let sent = 0;
  for (const r of rows) {
    try { await webpush.sendNotification(JSON.parse(r.body), JSON.stringify({ title: title || "KittyLove", body: body || "", url: url || "/" })); sent++; } catch (_) {}
  }
  return new Response(JSON.stringify({ sent }), { headers: { "Content-Type": "application/json" } });
});
