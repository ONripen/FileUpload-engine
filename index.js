
const express = require("express");
const multer = require("multer");

const app = express();

const port = 3000;


//file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    const name = Date.now() + "-" + file.originalname;
      cb (null, name);
    
  },
});
const upload = multer({storage: storage});

app.get("/", (req, res)=>{
    res.sendFile(__dirname + "/index.html");
    });  
    
    app.post("/", upload.array("value",4), (req, res)=>{
    res.send('I am successfully uploaded');
});

//application route

app.post("/", upload.array("value",4), (req, res)=>{
    res.send('Successfully');
});

app.listen(3000,() =>{
console.log("server is running at http://localhost:3000");
});


