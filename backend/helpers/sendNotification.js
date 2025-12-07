const nodemailer = require("nodemailer");
const Vonage = require("@vonage/server-sdk");
require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });

const sendNotification = async (donors, request) => {
  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const vonage = new Vonage({
    apiKey: process.env.VONAGE_API_KEY,
    apiSecret: process.env.VONAGE_API_SECRET,
  });

  for (const donor of donors) {
    const emailContent = `
      <p>Urgent Blood Request</p>
      <p>Blood Group: ${request.bloodGroup}</p>
      <p>Units Needed: ${request.bloodUnits}</p>
      <p>Location: ${request.city}, ${request.address}</p>
      <p><a href="http://localhost:8080/api/response/accept?donorId=${donor.id}&requestId=${request.id}">Accept</a></p>
      <p><a href="http://localhost:8080/api/response/reject?donorId=${donor.id}&requestId=${request.id}">Reject</a></p>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: donor.email,
      subject: "Urgent Blood Request",
      html: emailContent,
    });

    const text = `Urgent Blood Request. Blood Group: ${request.bloodGroup}, Units: ${request.bloodUnits}. Accept: http://localhost:8080/api/response/accept?donorId=${donor.id}&requestId=${request.id}`;
    await vonage.sms.send({ to: donor.mobile, from: "BloodBank", text });
  }
};

module.exports = sendNotification;
