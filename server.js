const http = require('http');

const PORT = process.env.PORT || 3000;

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderPage(title, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f4f6f8; color: #1f2937; text-align: center; padding: 60px 20px;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 32px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);">
    ${bodyHtml}
    <nav style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 14px;">
      <a href="/" style="margin: 0 8px; color: #2563eb; text-decoration: none;">Home</a>
      <a href="/about" style="margin: 0 8px; color: #2563eb; text-decoration: none;">About</a>
      <a href="/time" style="margin: 0 8px; color: #2563eb; text-decoration: none;">Time</a>
      <a href="/contact" style="margin: 0 8px; color: #2563eb; text-decoration: none;">Contact</a>
    </nav>
  </div>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  const requestTime = new Date().toLocaleString();
  console.log(`[${requestTime}] ${req.url}`);

  let statusCode = 200;
  let html = '';

  if (req.url === '/') {
    html = renderPage(
      'Home',
      `<h1>Welcome to my Node.js server!</h1>
       <p>This server handles multiple routes and returns HTML responses.</p>`
    );
  } else if (req.url === '/about') {
    html = renderPage(
      'About Me',
      `<h1>About Me</h1>
       <p><strong>Name:</strong> Estay</p>
       <p><strong>Group:</strong> AITU 2nd Year (Web Technologies 2)</p>
       <ul style="text-align: left; display: inline-block; line-height: 1.7;">
         <li>I am studying software development at Astana IT University.</li>
         <li>I am learning backend JavaScript and HTTP servers with Node.js.</li>
         <li>I enjoy building practical web applications.</li>
       </ul>`
    );
  } else if (req.url === '/time') {
    const serverTime = new Date().toLocaleString();
    html = renderPage(
      'Server Time',
      `<h1>Current Server Time</h1>
       <p style="font-size: 20px; color: #059669;"><strong>${serverTime}</strong></p>`
    );
  } else if (req.url === '/contact') {
    html = renderPage(
      'Contact',
      `<h1>Contact</h1>
       <p>Email: <a href="mailto:spongebobkzkz@gmail.com">spongebobkzkz@gmail.com</a></p>`
    );
  } else {
    statusCode = 404;
    html = renderPage(
      '404 - Page not found',
      `<h1 style="color: #dc2626;">404 – Page not found</h1>
       <p>The requested URL <code>${escapeHtml(req.url)}</code> does not exist on this server.</p>`
    );
  }

  res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
