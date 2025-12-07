require('dotenv').config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || "8080"
const cors = require('cors');

app.use(cors({
    origin: ["http://localhost:3001", "http://localhost:3000"],
}));

const fileUpload = require("express-fileupload");
const os = require("os");
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: os.tmpdir(),
    preserveExtension: true,
    parseNested: true
}));

app.use(express.json());
app.use(express.static("assets"));
module.exports = {app};
const requireDir = require("require-dir");
requireDir("./routes");
requireDir("./controllers", {recurse:true});

app.listen(PORT, () => {
    console.log(`server is running at http://localhost:${PORT}`)
})

// const otpRoutes = require("../src/controllers/auth/otp");
// app.use("/otp", otpRoutes);