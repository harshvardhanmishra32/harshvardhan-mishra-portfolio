const https = require('https');

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function isSingleEmail(email) {
  const [local, domain, extra] = email.split('@');
  if (email.length > 254 || !local || local.length > 64 || !domain || extra !== undefined) return false;

  const labels = domain.split('.');
  return local.split('.').every(part => /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+$/i.test(part))
    && labels.length > 1
    && labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const receiverEmail = 'harshvardhanmishra426@gmail.com';

  if (!resendApiKey) {
    return res.status(500).json({
      message: 'Server Configuration Error: Missing RESEND_API_KEY'
    });
  }

  try {
    const { name, email, message } = req.body || {};
    if (typeof name !== 'string' || /[\r\n]/.test(name) || typeof message !== 'string') {
      return res.status(400).json({ message: 'Invalid contact form submission.' });
    }
    if (typeof email !== 'string' || /[\r\n]/.test(email) || !isSingleEmail(email.trim())) {
      return res.status(400).json({ message: 'Enter a single valid email address.' });
    }
    const replyTo = email.trim();

    const payload = JSON.stringify({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: receiverEmail,
      reply_to: replyTo,
      subject: `New Portfolio Message from ${name}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(replyTo)}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
      `
    });

    const options = {
      hostname: 'api.resend.com',
      path: '/emails',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    };

    const data = await new Promise((resolve, reject) => {
      const request = https.request(options, (response) => {
        let body = '';
        response.on('data', (chunk) => body += chunk);
        response.on('end', () => {
          try {
            resolve({ status: response.statusCode, data: JSON.parse(body) });
          } catch (e) {
            reject(new Error('Failed to parse response JSON'));
          }
        });
      });

      request.on('error', (e) => reject(e));
      request.write(payload);
      request.end();
    });

    if (data.status === 200 || data.status === 201) {
      return res.status(200).json({ success: true, message: 'Message sent!' });
    } else {
      return res.status(data.status).json(data.data);
    }
  } catch (error) {
    console.error('Error submitting form via Resend:', error);
    return res.status(500).json({
      message: 'Internal Server Error',
      error: error.toString()
    });
  }
};
