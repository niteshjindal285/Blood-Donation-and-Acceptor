const { createRouter } = require("../../routes/apiRouter");
const { validate } = require("../../helpers/validations");
const { body } = require("express-validator");
const { BloodRequest, Token, Donor} = require("../../models");
const {sendNotification} = require("../../helpers/sendNotification");

const RequestBlood = async (req, res) => {
  try {
    const { bloodGroup, bloodUnit, city, address, pincode, token } = req.body;
    const tokenData = await Token.findOne({ where: { token } });
    console.log(tokenData);

    if (!tokenData) {
      return res.status(401).json({ msg: "Invalid or expired token" });
    }

    // Determine requester ID (either donor_id or acceptor_id)
    const requesterId = tokenData.donor_id || tokenData.acceptor_id;
    
    if (!requesterId) {
      return res.status(400).json({ msg: "Invalid requester" });
    }

    const newRequest = await BloodRequest.create({
        bloodGroup,
        bloodUnit,
        city,
        address,
        pincode,
        requesterId,
    });

    const donors = Donor.findAll({where: {bloodGroup, city}});

    if(!donors.length){
        return res.status(404).json({ msg: "No donors found in your area." });
    }
    await sendNotification(donors, newRequest);

    res.status(201).json({ msg: "Blood request raised and notifications sent." });

    console.log("Requester ID:", requesterId);
    return res.status(201).json({ msg: "Request receive successfully", newRequest });
  } catch (error) {
    console.error("Error in requestBlood:", error);
    return res.status(500).json({ msg: "server error", error: error.message });
  }
};

createRouter.post(
  "/RequestBlood",
  validate([
    body("bloodGroup").notEmpty().withMessage("bloodGroup is required"),
    body("bloodUnit").notEmpty().withMessage("bloodUnit is required"),
    body("city").notEmpty().withMessage("city is required"),
    body("address").notEmpty().withMessage("address is required"),
    body("pincode").notEmpty().withMessage("pincode is required"),
  ]),
  RequestBlood
);
