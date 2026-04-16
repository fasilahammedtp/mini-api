// const http = require("http");

// const server = http.createServer((req, res) => {
//   if (req.url === "/") {
//     res.end("Home Page");
//   } else if (req.url === "/about") {
//     res.end("About Page");
//   } else {
//     res.end("Page Not Found");
//   }
// });

// server.listen(5000, () => {
//   console.log("Server running on 5000...");
// });
//------------------------------------------------------------

// const http = require("http");

// const server = http.createServer((req, res) => {
//   res.write("Hello from server");
//   res.end();
// });

// server.listen(5000, () => {
//   console.log("Server running on port 5000");
// });

//-----------------------------------------------------------------

//----->Server checks URL + method → sends response with status code.
// const http=require("http");

// const server=http.createServer((req,res)=>{

//     if(req.url==="/" && req.method==="GET"){
//         res.statusCode=200;
//         res.end("welcome to the server");
//     }else if(req.url==="/product" && req.method==="GET"){
//         const product=[
//             {id:1,name:"shirt"},{id:2,name:"pant"}
//         ]
//         res.end(JSON.stringify(product));
//         res.statusCode=200
//     }else if(req.url==="/about" && req.method==="GET"){
//         res.statusCode=200;
//         res.end("about page");
//     }else{
//         res.statusCode=404;
//         res.end("Route not found")
//     }
// })

// server.listen(5000,()=>{
//     console.log("Server running at  port 5000");
// })
//------------------------------------------------------------------




const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {

  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  // HOME
  if (path === "/" && method === "GET") {
    res.statusCode = 200;
    res.end("Welcome to my server");
  }

  // GET PRODUCTS
  else if (path === "/products" && method === "GET") {
    const products = [
      { id: 1, name: "Shirt" },
      { id: 2, name: "Shoes" }
    ];

    res.setHeader("Content-Type", "application/json");
    res.statusCode = 200;
    res.end(JSON.stringify(products));
  }

  // POST PRODUCTS
  else if (path === "/products" && method === "POST") {
    res.statusCode = 201;
    res.end("Product created");
  }

  // GET USER WITH QUERY PARAM
  else if (path === "/user" && method === "GET") {
    const name = parsedUrl.query.name||"Guests";

    res.statusCode = 200;
    res.end(`Hello ${name}`);
  }

  // NOT FOUND
  else {
    res.statusCode = 404;
    res.end("Route not found");
  }

});

server.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});