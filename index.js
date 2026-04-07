import express from  "express"; 
import bodyParser from "body-parser";
import axios from "axios";
import ejs from "ejs";
import path from "path";


const app = express();
const port = 3000;

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

//GET request to start page 
app.get("/", (req, res) => {
    res.render("index.ejs");
})

//POST request to get the IP address and communicate with API and send data to EJS
app.post("/address", async (req, res) => {
    const ipAddress = req.body.IP_Adress;
    try {
        const response = await axios.get(
            `http://ip-api.com/json/${ipAddress}?fields=status,message,country,countryCode,region,regionName,city,zip,timezone,query`
        );
        const data = response.data;
        console.log(data);
        res.render("index.ejs", { data });
    } catch (error) {
        res.render("index.ejs", { data: null });
    }
    
});

//start of server
app.listen(port, () => {
    console.log("server is running on Port" + port);
});