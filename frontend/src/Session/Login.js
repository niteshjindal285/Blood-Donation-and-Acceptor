import React, {useState} from "react";
import Lottie from "lottie-react";
import "../App.css";
import RegisterAnimation from "../RegisterAnimation.json";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Login() {
  const history = useNavigate();
  const [formData, setFormData] = useState({
    mobile:"",
    password:"",
  });

  const handleChange = (e) => {
    const {name , value} = e.target;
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

  const login = async (e) => {
    e.preventDefault();

    if (!formData.mobile || !formData.password) {
      Swal.fire("Error", "All fields are required!", "error");
      return;
    }

    try{
      await axios.post("http://localhost:8080/api/create/loginUser",formData)
      .then((response) => {
        const {token} = response.data.createdToken;
        // console.log(token);
        localStorage.setItem("token", token);
        history("/needblood");

        setFormData({
          mobile: "",
          password: "",
        });
      })
      Swal.fire("Success", "Login successfully");
      // console.log(formData);
    }catch(error){
      console.log(error);
      Swal.fire("Error",error.response?.data?.msg, "error in API");
    }
  };

  return (
    <>
      <div className="register">
        <div className="container text-center">
          <div className="row">
            <div className="col-12 fs-1 fw-bold text-white">Login Page</div>
            <div className="col-6">
              <Lottie loop={true} animationData={RegisterAnimation} autoPlay />
            </div>

            <div className="col-5 offset-1 mt-5">
              <form onSubmit={login}>
              <div className="mb-3 text-start text-white">
                <label
                  for="exampleFormControlInput1"
                  className="form-label fw-bold fs-5 fw-bold fs-5"
                >
                  Mobile no.
                </label>
                <input
                  type="text"
                  name="mobile"
                  className="form-control"
                  id="exampleFormControlInput1"
                  placeholder="Mobile no."
                  value={formData.mobile}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3 text-start text-white">
                <label for="inputPassword5" className="form-label fw-bold fs-5">
                  Password
                </label>
                <input
                  type="password"
                  id="inputPassword5"
                  name="password"
                  class="form-control"
                  aria-describedby="passwordHelpBlock"
                  placeholder="Password***"
                  value={formData.password}
                  onChange={handleChange}
                ></input>
              </div>
              <button type="submit" class="btn btn-primary">
                Login
              </button>
              <a
                type="button"
                href="/registerAcceptor"
                class="btn btn-secondary ms-2"
              >
                Register Acceptors
              </a>
              <a
                type="button"
                href="/registerDonor"
                class="btn btn-secondary ms-2"
              >
                Register Donor
              </a>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
