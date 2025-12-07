const { createRouter } = require("../../routes/apiRouter");
const { validate } = require("../../helpers/validations");
const { body } = require("express-validator");
const nodemailer = require("nodemailer");
// const otpGenerator = require("otp-generator");
require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });

const otpStore = {};

const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    port: 465,
    secure: true, // true for port 465, false for other ports
    auth: {
       user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
  });

const sendEmailOtp = async(req, res) => {
    try{
        const {email} = req.body;

        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        otpStore[email] = otp;

        const mailOptions = {
                    from: process.env.EMAIL_USER,
                    to: email,
                    subject: "Your OTP Code",
                    text: `Your OTP code is ${otp}. It is valid for 5 minutes.`
                };
                try {
                 await transporter.sendMail(mailOptions);
                 res.status(200).json({ msg: "OTP sent successfully", email });
                } catch (error) {
                 res.status(500).json({ msg: "Error sending OTP", error: error.message });
        }
    }catch(error){
        console.error("Server Error:", error);
        return res.status(500).json({ msg: "Server error" });
    }
};

const verifyEmailOtp = async(req,res) => {
    try{
        const {emailOtp} = req.body;

        if (!emailOtp || !/^\d{4}$/.test(otp)) {
            return res.status(400).json({ msg: "Invalid OTP format!" });
        }

        for(const email in otpStore){
            if(otpStore[email] === otp){
                matchedEmail = email;
                break;
            }
        }

        if (!matchedEmail) {
            return res.status(400).json({ msg: "Invalid OTP! Please try again." });
        }

        delete otpStore[matchedEmail];

        return res.status(200).json({ msg: "OTP verified successfully!", email: matchedEmail });
    } catch (error) {
        console.error("Server Error:", error);
        return res.status(500).json({ msg: "Server error" });
    }
}


createRouter.post(
    "/sendEmailOtp",
    validate([
        body("email").notEmpty().withMessage("Email is required"),
    ]),
    sendEmailOtp
);
createRouter.post(
    "/verifyEmailOtp",
    validate([
        body("email").notEmpty().withMessage("OTP is required"),
    ]),
    verifyEmailOtp
);