import React, { useState } from "react";
import Lottie from "lottie-react";
import "../App.css";
import RegisterAnimation from "../RegisterAnimation.json";
// import Register1 from "../Register1.json";

export default function Register() {
  // const [mobile, setMobile] = useState("");

  // const handleMobileChange = (e) => {
  //   const value = e.target.value;

  //   // Allow only digits and restrict to 10 characters
  //   if (/^\d{0,10}$/.test(value)) {
  //     setMobile(value);
  //   }
  // };

  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");

  const handleMobileChange = (e) => {
    const value = e.target.value;

    // Allow only numbers
    if (isNaN(value)) {
      setError("Only numeric values are allowed.");
      return;
    }

    // Restrict length to 10 digits
    if (value.length > 10) {
      setError("Mobile number cannot exceed 10 digits.");
      return;
    }

    // Check for valid Indian mobile number criteria
    if (value.length === 10) {
      const firstDigit = value[0];
      if (!["6", "7", "8", "9"].includes(firstDigit)) {
        setError("Mobile number not valid");
        return;
      }
      setError(""); // Clear error if valid
    } else {
      setError(""); // Clear error for incomplete inputs
    }

    setMobile(value); // Update state if all checks pass
  };
  return (
    <>
      <div className="register">
        <div className="container text-center text-white">
          <div className="row pb-5">
            <div className="col-12 fw-bold fs-1">Register Page</div>
            <div className="col-6">
              <Lottie loop={true} animationData={RegisterAnimation} autoPlay />
            </div>

            <div className="col-5 offset-1 mt-2">
              <div className="mb-3 text-start">
                <label
                  for="exampleFormControlInput1"
                  className="form-label fw-bold fs-5 fw-bold fs-5"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="exampleFormControlInput1"
                  placeholder="Your name"
                />
              </div>
              <div className="mb-3 text-start">
                <label
                  for="exampleFormControlInput1"
                  className="form-label fw-bold fs-5 fw-bold fs-5"
                >
                  Mobile no.
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="exampleFormControlInput1"
                  placeholder="Mobile no."
                  value={mobile}
                  onChange={handleMobileChange}
                />
                {/* {mobile.length === 10 ? (
                  <small className="text-success">
                    Mobile number is valid.
                  </small>
                ) : (
                  <small className="text-white">
                    Please enter exactly 10 digits.
                  </small>
                )} */}
                {error && <small className="text-white">{error}</small>}
                {!error && mobile.length === 10 && (
                  <small className="text-success">
                    Mobile number is valid.
                  </small>
                )}
              </div>
              <div className="mb-3 text-start">
                <label
                  for="exampleFormControlInput1"
                  className="form-label fw-bold fs-5"
                >
                  Email address
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="exampleFormControlInput1"
                  placeholder="name@example.com"
                />
              </div>

              {/* nested form start */}
              <div className="row">
                <div className="col-12">
                  <div className="mb-3 text-start">
                    <label
                      for="exampleFormControlInput1"
                      className="form-label fw-bold fs-5"
                    >
                      Area
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="exampleFormControlInput1"
                      placeholder="Area/Street"
                    />
                  </div>
                </div>
                <div className="col-6">
                  <div className="mb-3 text-start">
                    <label
                      for="exampleFormControlInput1"
                      className="form-label fw-bold fs-5"
                    >
                      City
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="exampleFormControlInput1"
                      placeholder="City"
                    />
                  </div>
                </div>
                <div className="col-6">
                  <div className="mb-3 text-start">
                    <label
                      for="exampleFormControlInput1"
                      className="form-label fw-bold fs-5"
                    >
                      Pincode
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="exampleFormControlInput1"
                      placeholder="Pincode"
                    />
                  </div>
                </div>
                <div className="col-6 text-start">
                  <label
                    for="exampleFormControlInput1"
                    className="form-label fw-bold fs-5"
                  >
                    Blood Group
                  </label>
                  <select
                    class="form-select"
                    aria-label="Default select example"
                  >
                    <option selected>Blood group </option>
                    <option value="1">A+</option>
                    <option value="2">A-</option>
                    <option value="3">B+</option>
                    <option value="3">B-</option>
                    <option value="3">O+</option>
                    <option value="3">O-</option>
                    <option value="3">AB+</option>
                    <option value="3">AB-</option>
                  </select>
                </div>
                <div className="col-6 text-start">
                  <label
                    for="exampleFormControlInput1"
                    className="form-label fw-bold fs-5"
                  >
                    Gender
                  </label>
                  <select
                    class="form-select"
                    aria-label="Default select example"
                  >
                    <option selected>Select your gender </option>
                    <option value="1">Male</option>
                    <option value="2">Female</option>
                    <option value="3">Other</option>
                  </select>
                </div>
              </div>

              <div className="mb-3 text-start">
                <label for="inputPassword5" className="form-label fw-bold fs-5">
                  Password
                </label>
                <input
                  type="password"
                  id="inputPassword5"
                  class="form-control"
                  aria-describedby="passwordHelpBlock"
                  placeholder="Password***"
                ></input>
              </div>
              <a type="button" href="/login" class="btn btn-success ms-2">
                Submit
              </a>
              {/* nested form close */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


{/* Nested Form */}
                {/* <div className="row">
                  <div className="col-12">
                    <div className="mb-3 text-start">
                      <label className="form-label fw-bold fs-5">Area</label>
                      <input
                        type="text"
                        className="form-control"
                        name="area"
                        placeholder="Area/Street"
                        value={formData.area}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="mb-3 text-start">
                      <label className="form-label fw-bold fs-5">City</label>
                      <input
                        type="text"
                        className="form-control"
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="mb-3 text-start">
                      <label className="form-label fw-bold fs-5">Pincode</label>
                      <input
                        type="text"
                        className="form-control"
                        name="pincode"
                        placeholder="Pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-6 text-start">
                    <label className="form-label fw-bold fs-5">
                      Blood Group
                    </label>
                    <select
                      className="form-select"
                      name="bloodGroup"
                      value={formData.bloodGroup}
                      onChange={handleChange}
                    >
                      <option value="">Blood group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                    </select>
                  </div>
                  <div className="col-6 text-start">
                    <label className="form-label fw-bold fs-5">Gender</label>
                    <select
                      className="form-select"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                    >
                      <option value="">Select your gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div> */}