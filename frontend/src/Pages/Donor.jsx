// import React from "react";

// export default function Donor() {
//   return (
//     <>
//       <div className="container">
//         <div className="row">
//           <div className="col-12 mt-4 text-center py-5">
//             <h1>Be a Hero. Donate Blood, Save Lives.</h1>
//             <p>
//               Your one act of kindness can save multiple lives. Join us in this
//               mission.
//             </p>
//             <button type="submit" className="btn btn-success ms-2">
//               Become a Donor
//             </button>
//             <button type="submit" className="btn btn-success ms-2">
//               Request Blood
//             </button>
//           </div>
//           <div className="col-12 text-center bg-danger">
//             <h3>For Blood Donors</h3>
//           </div>
//           <div className="col-4 mt-3">
//             <div className="bg-danger">
//               <h4>Why Donate Blood?</h4>
//               <ul class="list-group list-group-numbered">
//                 <li class="list-group-item">Save lives in emergencies and critical surgeries</li>
//                 <li class="list-group-item">Help people with cancer, trauma victims, and more</li>
//                 <li class="list-group-item">Simple process with minimal time commitment</li>
//                 <li class="list-group-item">Feel the satisfaction of giving back to the community</li>
//               </ul>
//             </div>
//           </div>
//           <div className="col-4 mt-3">
//             <div className="bg-danger">
//               <h4>Eligibility</h4>
//               <ul class="list-group list-group-numbered">
//                 <li class="list-group-item">Healthy individuals aged 18-60</li>
//                 <li class="list-group-item">Weight over 50 kg (110 lbs)</li>
//                 <li class="list-group-item">Not donated blood in the past 3 months</li>
//                 <li class="list-group-item">No chronic or infectious diseases</li>
//               </ul>
//             </div>
//           </div>
//           <div className="col-4 mt-3">
//             <div className="bg-danger">
//               <h4>Steps to Donate</h4>
//               <ul class="list-group list-group-numbered">
//                 <li class="list-group-item">Register and sign in on our platform</li>
//                 <li class="list-group-item">Locate a nearby blood donation center</li>
//                 <li class="list-group-item">Schedule an appointment</li>
//                 <li class="list-group-item">Donate blood safely at the center</li>
//                 <li class="list-group-item">Track the impact of your donation</li>
//               </ul>
//             </div>
//           </div>
           
//           <div className="col-12 mt-4 text-center bg-danger">
//             <h3>How It Works</h3>
//             <p>Our platform simplifies the donation and request process, ensuring a seamless experience for both donors and acceptors.</p>
//           </div>
//           <div className="col-4 mt-3">
//             <div className="bg-danger text-center rounded py-3  ">
//               <h4>1. Register</h4>
//                 <p>Sign up on our platform to either donate blood or request blood.</p>
//             </div>
//           </div>
//           <div className="col-4 mt-3">
//             <div className="bg-danger text-center rounded py-3">
//               <h4>2. Match & Connect</h4>
//                 <p>Our system matches blood donors with acceptors based on blood type and proximity.</p>
//             </div>
//           </div>
//           <div className="col-4 my-3">
//             <div className="bg-danger text-center rounded py-3">
//               <h4>3. Donate or Receive</h4>
//                 <p>Donors provide blood, and acceptors receive it in time for their medical needs.</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }




import React from "react";
import "../App.css";

export default function Donor() {
  return (
    <>
      <div className="containerfluid donor-container">
        <div className="row">
          {/* Header Section */}
          <div className="col-12 text-center donor-header py-5">
            <h1>Be a Hero. Donate Blood, Save Lives.</h1>
            <p>Your one act of kindness can save multiple lives. Join us in this mission.</p>
            <a className="btn btn-light me-3" href="registerDonor">Become a Donor</a>
            <a className="btn btn-outline-light" href="registerAcceptor">Request Blood</a>
          </div>

          {/* For Blood Donors */}
          <div className="col-12 text-center section-title mt-4">
            <h2>For Blood Donors</h2>
          </div>

          <div className="col-lg-4 col-md-6 mt-3">
            <div className="info-card">
              <h3>Why Donate Blood?</h3>
              <ul>
                <li>Save lives in emergencies and critical surgeries</li>
                <li>Help people with cancer, trauma victims, and more</li>
                <li>Simple process with minimal time commitment</li>
                <li>Feel the satisfaction of giving back to the community</li>
              </ul>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 mt-3">
            <div className="info-card">
              <h3>Eligibility</h3>
              <ul>
                <li>Healthy individuals aged 18-60</li>
                <li>Weight over 50 kg (110 lbs)</li>
                <li>Not donated blood in the past 3 months</li>
                <li>No chronic or infectious diseases</li>
              </ul>
            </div>
          </div>

          <div className="col-lg-4 col-md-12 mt-3">
            <div className="info-card">
              <h3>Steps to Donate</h3>
              <ul>
                <li>Register and sign in on our platform</li>
                <li>Locate a nearby blood donation center</li>
                <li>Schedule an appointment</li>
                <li>Donate blood safely at the center</li>
                <li>Track the impact of your donation</li>
              </ul>
            </div>
          </div>

          {/* How It Works */}
          <div className="col-12 text-center section-title mt-5">
            <h2>How It Works</h2>
          </div>

          <div className="col-lg-4 col-md-6 mt-3">
            <div className="step-card">
              <h4>1. Register</h4>
              <p>Sign up on our platform to either donate blood or request blood.</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 mt-3">
            <div className="step-card">
              <h4>2. Match & Connect</h4>
              <p>Our system matches blood donors with acceptors based on blood type and proximity.</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-12 mt-3">
            <div className="step-card">
              <h4>3. Donate or Receive</h4>
              <p>Donors provide blood, and acceptors receive it in time for their medical needs.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
