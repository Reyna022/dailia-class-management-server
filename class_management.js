const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

app.get(`/`,(req,res)=>{
res.send(`
<!DOCTYPE html>
<html>
    <head>
    <style>
        body {
            background-color: #ffffffff;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            text-align: center;
            padding-top: 100px;
            color: rgba(51, 51, 51, 1);
        }
        .container {
            border:7px solid hsl(151.72deg 72.62% 45.05%);
            border-radius: 10px;
            max-width:70%;
            margin: 0 auto;
            box-shadow:0 0 12px #000000bf;
        }
        h1 {
            color:rgb(51, 210, 138);
            font-family:cursive;
            font-size: 5rem;
            margin-bottom:20px;
            filter:drop-shadow(2px 4px 4.1px rgb(50, 119, 64));
        }
    </style>
    </head>
    <body>
    <div class="container">
        <h1> Class Management</h1>
    </div>
    </body>
</html>
  `);
});

app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});