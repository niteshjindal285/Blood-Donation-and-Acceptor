// import React, { useState } from "react";
// import "../App.css";

// export default function Acceptors() {
//   const [data, setData] = useState({
//     bloodGroup: "",
//     bloodUnit: "",
//     city: "",
//     address: "",
//     pincode: "",
//   });

//   const handleChange = (e) => {
//     const {name,value} = e.target;
//     setData({...data, [name]: value});
//   }

//   // const RequestBlood = async (e) => {
//   //   e.preventDefault();

//   // }
//   return (
//     <>
//       <div className="containerfluid acceptor-container">
//         <div className="row">
//           {/* Hero Section */}
//           <div className="col-12 text-center acceptor-hero py-5">
//             <h1>Be a Hero. Donate Blood, Save Lives.</h1>
//             <p>Your one act of kindness can save multiple lives. Join us in this mission.</p>
//             <button className="btn btn-light me-3">Become a Donor</button>
//             <button className="btn btn-outline-light">Request Blood</button>
//           </div>

//           {/* For Blood Acceptors */}
//           <div className="col-12 text-center section-title mt-4">
//             <h2>For Blood Acceptors</h2>
//           </div>

//           <div className="col-lg-4 col-md-6 mt-3">
//             <div className="info-card">
//               <h3>What You Can Receive</h3>
//               <ul>
//                 <li>Emergency blood transfusions for surgeries</li>
//                 <li>Blood for cancer treatments and chemotherapy</li>
//                 <li>Blood for trauma and accident victims</li>
//                 <li>Blood for childbirth complications and more</li>
//               </ul>
//             </div>
//           </div>

//           <div className="col-lg-4 col-md-6 mt-3">
//             <div className="info-card">
//               <h3>How to Request Blood</h3>
//               <ul>
//                 <li>Register on the platform as a blood acceptor</li>
//                 <li>Fill in your required blood type and quantity</li>
//                 <li>Match with available donors near your location</li>
//                 <li>Coordinate with donors for blood delivery</li>
//               </ul>
//             </div>
//           </div>

//           <div className="col-lg-4 col-md-12 mt-3">
//             <div className="info-card">
//               <h3>Why It Matters</h3>
//               <ul>
//                 <li>Blood transfusions can save lives in critical moments</li>
//                 <li>Helps with ongoing medical treatments and surgeries</li>
//                 <li>Assists victims of accidents and trauma</li>
//                 <li>Provides necessary blood for cancer and chronic illness treatments</li>
//               </ul>
//             </div>
//           </div>

//           {/* How It Works */}
//           <div className="col-12 text-center section-title mt-5">
//             <h2>How It Works</h2>
//           </div>

//           <div className="col-lg-4 col-md-6 mt-3">
//             <div className="step-card">
//               <h4>1. Register</h4>
//               <p>Sign up on our platform to either donate blood or request blood.</p>
//             </div>
//           </div>

//           <div className="col-lg-4 col-md-6 mt-3">
//             <div className="step-card">
//               <h4>2. Match & Connect</h4>
//               <p>Our system matches blood donors with acceptors based on blood type and proximity.</p>
//             </div>
//           </div>

//           <div className="col-lg-4 col-md-12 mt-3">
//             <div className="step-card">
//               <h4>3. Donate or Receive</h4>
//               <p>Donors provide blood, and acceptors receive it in time for their medical needs.</p>
//             </div>
//           </div>

//           {/* Request Form */}
//           <div className="col-12 text-center mt-5">
//             <h2>Raise request for Blood</h2>
//           </div>
//           <div className="col-md-8 col-lg-6 mx-auto form-container">
//             <form>
//               <div className="mb-3">
//                 <label className="form-label">Blood Group</label>
//                 <select className="form-select" name="bloodGroup" value={data.bloodGroup} onChange={handleChange}>
//                   <option value="">Select Blood Group</option>
//                   <option value="A+">A+</option>
//                   <option value="A-">A-</option>
//                   <option value="B+">B+</option>
//                   <option value="B-">B-</option>
//                   <option value="O+">O+</option>
//                   <option value="O-">O-</option>
//                   <option value="AB+">AB+</option>
//                   <option value="AB-">AB-</option>
//                 </select>
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">Blood Unit</label>
//                 <select className="form-select" name="bloodUnit" value={data.bloodUnit}onChange={handleChange}>
//                   {/* <option value="">How much unit Blood require ?</option> */}
//                   <option value="1">1</option>
//                   <option value="2">2</option>
//                   <option value="3">3</option>
//                   <option value="4">4</option>
//                   <option value="5">5</option>
//                   {/* <option value="O-">O-</option>
//                   <option value="AB+">AB+</option>
//                   <option value="AB-">AB-</option> */}
//                 </select>
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">City</label>
//                 <input type="text" name="city" value={data.city} onChange={handleChange}className="form-control" placeholder="City" />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">Address</label>
//                 <input type="text" name="address" value={data.address} onChange={handleChange} className="form-control" placeholder="Enter your full address" />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">Pincode</label>
//                 <input type="text" name="pincode" value={data.pincode} onChange={handleChange}className="form-control" placeholder="Pincode" />
//               </div>
//               <button type="submit" className="btn btn-primary">Submit</button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }





import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "../App.css";

export default function Acceptors() {
  const token = localStorage.getItem("token");
  console.log(token);
  const [data, setData] = useState({
    bloodGroup: "",
    bloodUnit: "",
    city: "",
    address: "",
    pincode: "",
    token:token,
  });

  const [requests, setRequests] = useState([]); // Store blood requests

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const RequestBlood = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token"); // Check token in localStorage
    if (!token) {
      Swal.fire("Error", "You are not logged in. Please log in to request blood.", "error");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8080/api/create/requestBlood",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`, // Send token in headers
          },
        }
      );

      console.log("Request Sent Successfully:", response.data);

      // Update the UI dynamically with the new request
      setRequests([...requests, data]);

      Swal.fire("Success", "Blood request submitted successfully!", "success");

      // Reset the form after submission
      setData({
        bloodGroup: "",
        bloodUnit: "",
        city: "",
        address: "",
        pincode: "",
      });
    } catch (error) {
      console.error("Request Failed:", error.response?.data || error.message);
      Swal.fire("Error", error.response?.data?.msg || "Failed to submit request", "error");
    }
  };

  return (
    <>
      <div className="containerfluid acceptor-container">
        <div className="row">
          {/* Hero Section */}
          <div className="col-12 text-center acceptor-hero py-5">
            <h1>Be a Hero. Donate Blood, Save Lives.</h1>
            <p>Your one act of kindness can save multiple lives. Join us in this mission.</p>
            <a className="btn btn-light me-3" href="registerDonor">Become a Donor</a>
            <a className="btn btn-outline-light" href="registerAcceptor">Request Blood</a>
          </div>

          {/* Request Form */}
          <div className="col-12 text-center mt-5">
            <h2>Raise Request for Blood</h2>
          </div>
          <div className="col-md-8 col-lg-6 mx-auto form-container">
            <form onSubmit={RequestBlood}>
              <div className="mb-3">
                <label className="form-label">Blood Group</label>
                <select className="form-select" name="bloodGroup" value={data.bloodGroup} onChange={handleChange}>
                  <option value="">Select Blood Group</option>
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
              <div className="mb-3">
                <label className="form-label">Blood Unit</label>
                <select className="form-select" name="bloodUnit" value={data.bloodUnit} onChange={handleChange}>
                <option value="">Select Blood Unit</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">City</label>
                <input type="text" name="city" value={data.city} onChange={handleChange} className="form-control" placeholder="City" />
              </div>
              <div className="mb-3">
                <label className="form-label">Address</label>
                <input type="text" name="address" value={data.address} onChange={handleChange} className="form-control" placeholder="Enter your full address" />
              </div>
              <div className="mb-3">
                <label className="form-label">Pincode</label>
                <input type="text" name="pincode" value={data.pincode} onChange={handleChange} className="form-control" placeholder="Pincode" />
              </div>
              <button type="submit" className="btn btn-primary">Submit</button>
            </form>
          </div>

          {/* Blood Requests Display */}
          <div className="col-12 text-center mt-5">
            <h2>Active Blood Requests</h2>
          </div>
          <div className="col-12 d-flex flex-wrap justify-content-center">
            {requests.length > 0 ? (
              requests.map((request, index) => (
                <div key={index} className="request-card p-3 m-3 border rounded shadow-sm">
                  <h4>{request.bloodGroup} Blood Required</h4>
                  <p><strong>Units:</strong> {request.bloodUnit}</p>
                  <p><strong>City:</strong> {request.city}</p>
                  <p><strong>Address:</strong> {request.address}</p>
                  <p><strong>Pincode:</strong> {request.pincode}</p>
                </div>
              ))
            ) : (
              <p>No active blood requests</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
