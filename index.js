
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });

  res.end(`
    <!DOCTYPE html>
    <html lang="hi">
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Free Cloud Video Studio</title>
      <style>
        body { background:#101827; color:white; font-family:Arial; padding:25px; }
        .box { max-width:500px; margin:40px auto; background:#1e293b; padding:25px; border-radius:15px; }
        input, select, button { width:100%; padding:13px; margin:10px 0; box-sizing:border-box; border-radius:8px; }
        button { background:#2563eb; color:white; border:0; font-weight:bold; }
      </style>
    </head>
    <body>
      <div class="box">
        <h1>🎬 Free Cloud Video Studio</h1>
        <p>अपना नया वीडियो प्रोजेक्ट बनाएँ</p>
        <form action="/create" method="GET">
          <input name="topic" placeholder="Video Topic" required>
          <select name="language">
            <option>Hindi</option>
            <option>English</option>
            <option>Both</option>
          </select>
          <select name="format">
            <option>9:16 Shorts</option>
            <option>16:9 YouTube</option>
          </select>
          <input name="duration" type="number" placeholder="Duration (seconds)" value="30">
          <button type="submit">Create Project</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Video Studio running on port 3000");
});
