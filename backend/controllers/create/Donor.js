const { Donor } = require("../../models");
const bcrypt = require("bcrypt");
const { createRouter } = require("../../routes/apiRouter");
const { validate } = require("../../helpers/validations");
const { body } = require("express-validator");
const { uploadImage } = require("../../helpers");

const RegisterDonor = async (req, res) => {
  try {
    const {
      fullName,
      mobile,
      email,
      pincode,
      city,
      area,
      gender,
      bloodGroup,
      password,
    } = req.body;

    const { adharImage, yourImage } = req.files;

    const adhar_Image = uploadImage(adharImage, "images/adharImages");
    const your_Image = uploadImage(yourImage, "images/yourImages");

    const hashPassword = await bcrypt.hash(password, 10)

    const RegisterDonor = await Donor.create({
      fullName,
      mobile,
      email,
      pincode,
      city,
      area,
      gender,
      bloodGroup,
      password: hashPassword,
      adharImage: adhar_Image,
      yourImage: your_Image,
    });

    return res.status(201).json({msg:"Donor registered successfully",RegisterDonor});
  } catch (error){
    return res.status(500).json({msg:"Server Error",error: error.message});
  }
};

createRouter.post(
    "/RegisterDonor",
    validate([
        body("fullName").notEmpty().withMessage("fullName is required"),
      body("mobile").notEmpty().withMessage("mobile is required"),
      body("email").notEmpty().withMessage("email is required"),
      body("pincode").notEmpty().withMessage("pincode is required"),
      body("city").notEmpty().withMessage("city is required"),
      body("area").notEmpty().withMessage("area is required"),
      body("gender").notEmpty().withMessage("gender is required"),
      body("bloodGroup").notEmpty().withMessage("bloodGroup is required"),
      body("password").notEmpty().withMessage("password is required"),
    ]),
    RegisterDonor
)