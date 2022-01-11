const express = require("express");
const mongoose =require("mongoose");
const app = express();

const UsreModel = require("./models/Usr");

app.use(express.json());

mongoose.connect("mongodb+srv://fouad:fouad@myapp.16cfm.mongodb.net/app?retryWrites=true&w=majority", 
{
    useNewUrlParser: true,
})

app.get("/", async (req, res) => {
    const usr = new UsreModel({usrName :"Fouadd"})
    try{
        await usr.save();
        res.send("data saved");
    }catch (err){
        console.log(err);
    }
});

app.listen(3001, () => {console.log("server started on port 3001")})