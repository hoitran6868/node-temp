const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Welcome to our homepage");
    return;
  }

  if (req.url === "/about") {
    res.end("Here is our short history");
    return;
  }
  res.end(`
    <h1>Oops!</h1>
    <p>We can't seem to find the page you are looking for</p>
    <a href='/'>back home</a>
  `);
});

server.listen(5000);

// Because we do not have the return so JS will keep reading the following code
// and  give a error.(At the bottom of the function we send back err message as well.That is not allowed)
// 1 req - we can send only 1 response/request

// Solutions
// 1.setup return
// 2.if/else if/else
