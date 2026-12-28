const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

function safeJoin(base, reqPath) {
  const clean = path.normalize(decodeURIComponent(reqPath)).replace(/^(\.\.(\/|\\|$))+/, '');
  const full = path.join(base, clean);
  if (!full.startsWith(base)) return null;
  return full;
}

function serveFile(res, filePath, cacheControl = 'public, max-age=3600') {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.html') {
    let html = fs.readFileSync(filePath, 'utf8');
    if (html.includes('</head>') && !html.includes('/theme-10xbyai.css')) {
      html = html.replace('</head>', '<link rel="stylesheet" href="/theme-10xbyai.css"/></head>');
    }
    if (html.includes('</body>') && !html.includes('/brand-10xbyai.js')) {
      html = html.replace('</body>', '<script src="/brand-10xbyai.js" defer></script></body>');
    }
    res.writeHead(200, {
      'Content-Type': MIME[ext],
      'Cache-Control': 'no-cache',
    });
    return res.end(html);
  }
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': (ext === '.css' || ext === '.js') ? 'no-cache' : cacheControl,
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const parsed = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = parsed.pathname;

  // Stub API routes so zero 404 console errors appear locally
  if (pathname === '/api/visitor-revenue') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ revenue: null }));
  }
  if (pathname === '/api/lp/ctx') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({}));
  }

  // Handle Next.js <Image> optimizer requests locally with exact mirrored images
  if (pathname === '/_next/image') {
    const targetUrl = parsed.searchParams.get('url');
    if (targetUrl) {
      const localImg = safeJoin(PUBLIC_DIR, targetUrl.replace(/^https?:\/\/[^/]+/, ''));
      if (localImg && fs.existsSync(localImg) && fs.statSync(localImg).isFile()) {
        return serveFile(res, localImg, 'no-cache');
      }
    }
    res.writeHead(404);
    return res.end('Image not found');
  }

  // Exact file match
  const exact = safeJoin(PUBLIC_DIR, pathname);
  if (exact && fs.existsSync(exact) && fs.statSync(exact).isFile()) {
    const cc = pathname.includes('1tti_q9fhotyw.js') ? 'no-cache' : pathname.startsWith('/_next/static/') ? 'public, max-age=31536000, immutable' : 'no-cache';
    return serveFile(res, exact, cc);
  }

  // Route -> <route>/index.html
  const routeIndex = safeJoin(PUBLIC_DIR, path.join(pathname, 'index.html'));
  if (routeIndex && fs.existsSync(routeIndex) && fs.statSync(routeIndex).isFile()) {
    return serveFile(res, routeIndex, 'no-cache');
  }

  // Root fallback for SPA routes
  const fallback = path.join(PUBLIC_DIR, 'index.html');
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  if (fs.existsSync(fallback)) {
    return res.end('<h1>404 - Page not mirrored yet</h1><p><a href="/">Go Home</a></p>');
  }
  res.end('Not Found');
});

server.listen(PORT, () => {
  console.log(`Acquisition.com local mirror running at http://localhost:${PORT}`);
});
