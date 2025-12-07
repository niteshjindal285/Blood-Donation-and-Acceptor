import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function VerificationModal({ closeModal }) {
    const [otp, setOtp] = useState("");

    console.log(otp);

    const verifyOtp = async (e) => {
      e.preventDefault();
      try {
        const response = await axios.post("http://localhost:8080/api/create/verify_otp", {
          otp: otp,
        });
    
        Swal.fire("Success", "OTP verified successfully!", "success");
        closeModal(); // Assuming you have a function to close the OTP modal
        console.log(response.data);
      } catch (error) {
        console.log("Error occurred", error);
        Swal.fire("Error", error.response?.data?.msg || "Failed to verify OTP", "error");
      }
    };
    

    return (
        <div className="modal show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Enter OTP</h5>
                        <button className="btn-close" onClick={closeModal}></button>
                    </div>
                    <div className="modal-body">
                        <input
                            type="text"
                            className="form-control"
                            maxLength="4"
                            placeholder="Enter OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                        />
                    </div>
                    <div className="modal-footer">
                        <button className="btn btn-primary" onClick={verifyOtp}>
                            Verify OTP
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
