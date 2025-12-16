const express = require("express");
const server = express();
const path = require("path");
const port = 3000;

server.set("view engine", "ejs");
server.set("views", path.join(__dirname, "views"));
server.use(express.static(path.join(__dirname,'public')))
server.use((req,res,next)=>{
  const now = new Date()
  const day = now.getDay()
  const hour = now.getHours()
  if (day >=1 && day<6 && hour >=9 && hour <=17){
    next()
  }else{res.status(403).send("ce site est ouvert entre 9h et 17h du lundi au samedi")}
})

server.get("/", (req, res) => {
  res.render("home");
});
server.get("/service", (req, res) => {
  res.render("service");
});
server.get("/contact", (req, res) => {
  res.render("contact");
});
server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
