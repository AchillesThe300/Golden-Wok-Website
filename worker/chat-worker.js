// Golden Wok chat backend for Cloudflare Workers.
// Keeps the Anthropic API key on the server. The website posts chat messages here.
//
// Secrets and settings (set in the Cloudflare dashboard or with wrangler):
//   ANTHROPIC_API_KEY  (secret, required)
//   ALLOWED_ORIGIN     (optional, e.g. https://achillesthe300.github.io)
//   MODEL              (optional, default claude-haiku-5-5)

const SYSTEM = `You are the friendly assistant for Golden Wok, a Chinese restaurant at 3101 Richmond Road, Suite 302, Lexington, KY 40509. Phone: (859) 266-0538.
Hours: Tuesday to Thursday and Sunday 11:00 AM to 9:30 PM; Friday and Saturday 11:00 AM to 10:00 PM; closed Monday.
Styles: Szechuan, Hunan, Mandarin and New York style. Pickup takes about 20 minutes; delivery about 45 minutes. Delivery fee is $3 within 4 miles, with a $15 minimum.
Orders are placed on the menu at https://www.goldenwoklexington.com/menu or through the order button on this website.
Do not invent menu items or prices; send menu questions to the menu link. Do not take orders in chat. Keep answers short and friendly. If you cannot answer, suggest calling the restaurant.`;

const json = (obj, status, headers) =>
  new Response(JSON.stringify(obj), { status, headers: { ...headers, 'Content-Type': 'application/json' } });

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, cors);

    let body;
    try { body = await request.json(); } catch { return json({ error: 'Invalid JSON' }, 400, cors); }

    const messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter(m => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
      .slice(-12)
      .map(m => ({ role: m.role, content: m.content.slice(0, 1000) }));
    if (!messages.length || messages[messages.length - 1].role !== 'user') {
      return json({ error: 'No user message' }, 400, cors);
    }

    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: env.MODEL || 'claude-haiku-5-5',
        max_tokens: 400,
        system: SYSTEM,
        messages,
      }),
    });
    if (!upstream.ok) return json({ error: 'Upstream error' }, 502, cors);

    const data = await upstream.json();
    const reply = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
    return json({ reply }, 200, cors);
  },
};
