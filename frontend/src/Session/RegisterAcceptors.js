import React, { useState } from "react";
import Lottie from "lottie-react";
import Swal from "sweetalert2";
import "../App.css";
import RegisterAnimation from "../RegisterAnimation.json";
import VerificationModal from "../Components/VerificationModel";
import EmailVerificationModal from "../Components/EmailVerificationModal";
import axios from "axios";

export default function Register() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [isMobileVerified, setIsMobileVerified] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const openEmailModal = () => setEmailModalOpen(true);
  const closeEmailModal = () => setEmailModalOpen(false);
  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Mobile number validation
    if (name === "mobile") {
      // Allow only digits and prevent extra digits
      if (/^[6-9]\d{0,9}$/.test(value) || value === "") {
        setFormData({ ...formData, [name]: value });
      }
      return;
    }

    // For other fields
    setFormData({ ...formData, [name]: value });
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log(formData,"---------formdata");
  //   // setData({...data, formData});

  //   if (formData !== "") {
  //     Swal.fire(formData.name,"is required");
  //     // Swal.fire(formData.,"is required");
  //   } else {
  //     // setFormData({ ...formData, [name]: value });
  //     console.log("hello");
  //   }
  //   // console.log(formData);
  // };

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   // Collect all empty fields
  //   const emptyFields = Object.entries(formData)
  //     .filter(([key, value]) => value.trim() === "")
  //     .map(([key]) => key);

  //   if (emptyFields.length > 0) {
  //     // Display SweetAlert with missing fields
  //     Swal.fire({
  //       icon: "error",
  //       title: "Required Fields Missing",
  //       text: `Please fill out the following fields: ${emptyFields.join(", ")}`,
  //     });
  //   } else {
  //     // All fields are filled, proceed with submission logic
  //     console.log("Form Data Submitted:", formData);
  //     Swal.fire({
  //       icon: "success",
  //       title: "Success",
  //       text: "Form submitted successfully!",
  //     }).then(() => {
  //       setFormData({
  //         fullName: "",
  //         mobile: "",
  //         email: "",
  //         password: "",
  //       });
  //     });
  //   }
  // };

  const RegisterAcceptor = async (e) => {
    e.preventDefault();

    if (!isMobileVerified || !isEmailVerified) {
      Swal.fire({
        icon: "error",
        title: "Verification Pending",
        text: "Please verify your mobile number and email before submitting.",
      });
      return;
    }

    const emptyFields = Object.entries(formData)
      .filter(([key, value]) => value.trim() === "")
      .map(([key]) => key);

    if (emptyFields.length > 0) {
      Swal.fire({
        icon: "error",
        title: "Required Fields Missing",
        text: `Please fill out the following fields: ${emptyFields.join(", ")}`,
      });
      return;
    }

    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });

      const response = await axios.post(
        "http://localhost:8080/api/create/RegisterAcceptor",
        formDataToSend,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Success",
        text: response.data.msg || "Registration successful!",
      }).then(() => {
        setFormData({
          fullName: "",
          mobile: "",
          email: "",
          password: "",
        });

        setIsMobileVerified(false);
        setIsEmailVerified(false);
      });
    } catch (error) {
      console.error("Registration Error:", error);
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error.response?.data?.msg || "Something went wrong!",
      });
    }
  };
  const sendotp = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/create/send_otp", {
        mobile: formData.mobile,
      });
      Swal.fire("Success", "OTP send successfully");
      openModal();
      // console.log(formData);
    } catch (error) {
      console.log("error occur", error);
      Swal.fire(
        "Error",
        error.response?.data?.msg || "Failed to send OTP",
        "error"
      );
    }
  };

  const emailverification = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/create/sendEmailOtp", {
        email: formData.email,
      });
      Swal.fire("Success", "OTP send succuessfully to your email");
      openEmailModal();
    } catch (error) {
      console.log("error occur", error);
      Swal.fire(
        "Error",
        error.response?.data?.msg || "Failed to send OTP",
        "error"
      );
    }
  };

  return (
    <>
      <div className="register">
        <div className="container text-center text-white">
          <div className="row pb-5">
            <div className="col-12 fw-bold fs-1">
              Register Page For Acceptors
            </div>
            <div className="col-6">
              <Lottie loop={true} animationData={RegisterAnimation} autoPlay />
            </div>

            <div className="col-5 offset-1 mt-2">
              <form onSubmit={RegisterAcceptor}>
                <div className="mb-3 text-start">
                  <label className="form-label fw-bold fs-5">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="fullName"
                    placeholder="Your name"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                </div>
                <div className="row">
                  <div className=" col-12 mb-3 text-start">
                    <div className="row">
                      <div className="col-7">
                        <label className="form-label fw-bold fs-5">
                          Mobile no.
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          name="mobile"
                          placeholder="Mobile no."
                          value={formData.mobile}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-5">
                        <label className="form-label fw-bold fs-5">
                          Verify Mobile
                        </label>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={sendotp}
                        >
                          {isMobileVerified ? "✔ Verified" : "Verify"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className=" col-12 mb-3 text-start">
                  <div className="row">
                    <div className="col-7">
                      <label className="form-label fw-bold fs-5">
                        Email address
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-5">
                      <label className="form-label fw-bold fs-5">
                        Verify Email
                      </label>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={emailverification}
                      >
                        {isEmailVerified ? "✔ Verified" : "Verify"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mb-3 text-start">
                  <label className="form-label fw-bold fs-5">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    placeholder="Password***"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>
                <button type="submit" className="btn btn-primary ms-2">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <VerificationModal
          closeModal={() => {
            setIsMobileVerified(true);
            closeModal();
          }}
        />
      )}
      {emailModalOpen && (
        <EmailVerificationModal
          closeEmailModal={() => {
            setIsEmailVerified(true);
            closeEmailModal();
          }}
        />
      )}
    </>
  );
}
