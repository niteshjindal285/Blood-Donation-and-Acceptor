const { createRouter } = require("../../routes/apiRouter");
const { validate } = require("../../helpers/validations");
const { body } = require("express-validator");
const { Vonage } = require("@vonage/server-sdk");
require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });

const otpStore = {}; // { otp: mobileNumber }

const vonage = new Vonage({
    apiKey: process.env.VONAGE_API_KEY,
    apiSecret: process.env.VONAGE_API_SECRET
});

// Send OTP API
const send_otp = async (req, res) => {
    try {
        const { mobile } = req.body;

        if (!mobile || !/^[6-9]\d{9}$/.test(mobile)) {
            return res.status(400).json({ msg: "Invalid mobile number!" });
        }

        // Generate a 4-digit numeric OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        otpStore[otp] = mobile; // Store OTP as key, mobile as value

        const from = "Pratham khandelwal";
        const text = `Your OTP is: ${otp}. Do not share this with anyone.`;

        try {
            const response = await vonage.sms.send({
                to: `+91${mobile}`, // Ensure country code is included
                from,
                text
            });

            console.log("Vonage Response:", response.messages); // Debugging

            return res.status(200).json({ msg: "OTP sent successfully!",otp });
        } catch (error) {
            console.error("Vonage Error:", error);
            return res.status(500).json({ msg: "Failed to send OTP", error: error.message });
        }
    } catch (error) {
        console.error("Server Error:", error);
        return res.status(500).json({ msg: "Server error" });
    }
};

// Verify OTP API (without mobile number)
const verify_otp = async (req, res) => {
    try {
        const { otp } = req.body;

        if (!otp || !/^\d{4}$/.test(otp)) {
            return res.status(400).json({ msg: "Invalid OTP format!" });
        }

        // Check if OTP exists in storage
        const mobile = otpStore[otp];

        if (!mobile) {
            return res.status(400).json({ msg: "Invalid or expired OTP!" });
        }

        // OTP is correct, remove it from storage
        delete otpStore[otp];

        return res.status(200).json({ msg: "OTP verified successfully!", mobile });
    } catch (error) {
        console.error("Server Error:", error);
        return res.status(500).json({ msg: "Server error" });
    }
};

createRouter.post(
    "/send_otp",
    validate([
        body("mobile").notEmpty().withMessage("Mobile number is required"),
    ]),
    send_otp
);

createRouter.post(
    "/verify_otp",
    validate([
        body("otp").notEmpty().withMessage("OTP is required"),
    ]),
    verify_otp
);

module.exports = createRouter;