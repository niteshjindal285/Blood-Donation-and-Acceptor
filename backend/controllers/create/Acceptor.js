const { Acceptor } = require("../../models");
const { createRouter } = require("../../routes/apiRouter");
const { validate } = require("../../helpers/validations");
const { body } = require("express-validator");
const bcrypt = require("bcrypt");
// const e = require("express");

const RegisterAcceptor = async (req, res) => {
  try {
    const { fullName, mobile, email, password } = req.body;

    const hashPassword = await bcrypt.hash(password, 10)

    const RegisterAcceptor = await Acceptor.create({
        fullName,
        mobile,
        email,
        password: hashPassword  ,
    });
    return res.status(201).json({msg:"Acceptor Registered successfully", RegisterAcceptor});
  } catch (error) {
    return res.status(500).json({msg:"Server error", error:error.message});
  }
};

createRouter.post(
    "/RegisterAcceptor",
    validate([
        body("fullName").notEmpty().withMessage("fullName is required"),
        body("mobile").notEmpty().withMessage("mobile is required"),
        body("email").notEmpty().withMessage("email is required"),
        body("password").notEmpty().withMessage("password is required"),
    ]),
    RegisterAcceptor
)
