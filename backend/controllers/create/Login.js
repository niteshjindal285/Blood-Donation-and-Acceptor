// const {Donor,Acceptor,Token} = require("../../models");
// const bcrypt = require("bcrypt");
// const {createRouter} = require("../../routes/apiRouter");
// const {validate} = require("../../helpers/validations");
// const {body} = require("express-validator");
// const jwt = require('jsonwebtoken');
// const { where } = require("sequelize");
// require("dotenv").config();

// const login = async (req, res) => {
//     try{
//         const {mobile, password} = req.body;

//         const donor = await Donor.findOne({
//             where: {
//                 mobile,
//             },
//         });

//         const acceptor = await Acceptor.findOne({
//             where: {
//                 mobile,
//             },
//         });

//         if(!donor){
//             return res.json({msg: "Donor not found"});
//         }
//         if(!acceptor){
//             return res.json({msg: "Acceptor not found"});
//         }

//         const validDonorPassword = await bcrypt.compare(password, donor.password);
//         const validAcceptorPassword = await bcrypt.compare(password, acceptor.password);

//         if(!validDonorPassword){
//             return res.json({msg: "Invalid password"});
//         }

//         if(!validAcceptorPassword){
//             return res.json({msg: "Invalid password"});
//         }

//         const token = jwt.sign({id: donor.id, mobile: donor.mobile}, process.env.JWT_SECRET);
//     }
// }

const { Donor, Acceptor, Token } = require("../../models");
const bcrypt = require("bcrypt");
const { createRouter } = require("../../routes/apiRouter");
const { validate } = require("../../helpers/validations");
const { body } = require("express-validator");
const jwt = require("jsonwebtoken");
// const bodyParser = require("body-parser");
require("dotenv").config({
  path: require("path").resolve(__dirname, "../../.env"),
});

// console.log(process.env.JWT_SECRET);

const loginUser = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    // Find user in Donor table
    let user = await Donor.findOne({ where: { mobile } });
    let userType = "donor";

    // If not found, check in Acceptor table
    if (!user) {
      user = await Acceptor.findOne({ where: { mobile } });
      userType = "acceptor";
    }

    // If user does not exist in both tables
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    // Validate password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ msg: "Invalid password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, mobile: user.mobile, role: userType },
      process.env.JWT_SECRET
    );

    // Save token in the Token table
    const createdToken = await Token.create({
      donor_id: userType === "donor" ? user.id : null,
      acceptor_id: userType === "acceptor" ? user.id : null,
      token,
    });

    // Return the token
    return res.status(201).json({
      msg: "Login successful",
    //   token,
    //   userType,
    createdToken,
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};

createRouter.post(
  "/loginUser",
  validate([
    body("mobile").notEmpty().withMessage("mobile is required"),
    body("password").notEmpty().withMessage("password is required"),
  ]),
  loginUser
);