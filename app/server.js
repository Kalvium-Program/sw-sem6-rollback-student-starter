const http = require('node:http');
const {execFile} = require('node:child_process');
const release = process.env.RELEASE;
http.createServer((req, res) => {
  const send = (status, body) => {res.writeHead(status, {'Content-Type':'application/json'}); res.end(JSON.stringify(body)+'\n');};
  if (req.url === '/version') return send(200, {release});
  if (req.url !== '/api/events') return send(404, {error:'not found'});
  if (release === '1.1.0') {
    console.error('release=1.1.0 route=/api/events status=500 reason=events handler unavailable');
    return send(500, {error:'events handler unavailable'});
  }
  execFile('psql',['-h','db','-U','practice','-d','practice','-Atc',"SELECT COALESCE(json_agg(r ORDER BY r.id),'[]'::json) FROM records r"],{timeout:4000},(err, text) => {
    if (err) { console.error('database read failed'); return send(500, {error:'database read failed'}); }
    send(200, JSON.parse(text));
  });
}).listen(3000,'0.0.0.0');
