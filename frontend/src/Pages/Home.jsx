// import React from "react";
// import "../App.css";
// // import home_image from ""

// export default function Home() {
//   return (
//     <>
//       <div class="container-fluid text-center">
//         <div class="row">
//           <div class="col home-section1">
//             <h1 className="mt-5">Donate Blood, Save Lives</h1>
//             <p>
//               Join our mission to ensure a safe and sufficient blood supply for
//               those in need.
//             </p>
//             <button type="button" class="btn btn-dark mt-4">
//               Know more
//             </button>
//           </div>
//         </div>
//         <div className="container">
//           <div className="row mt-4">
//             <div className="col-12 mb-4">
//               <h2>Why Choose LifeSaver Blood Bank?</h2>
//             </div>
//             <div className="col-3 offset-1 py-3 rounded text-start bg-info">
//               <div>
//                 <h4 className="text-danger">Reliable Services</h4>
//                 <p>24/7 availability of blood for emergencies.</p>
//               </div>
//             </div>
//             <div className="col-3 ms-5 py-3 rounded text-start">
//               <div>
//                 <h4 className="text-danger">Health & Safety</h4>
//                 <p>Safe and hygienic blood donation practices.</p>
//               </div>
//             </div>
//             <div className="col-3 ms-5 py-3 rounded text-start">
//               <div>
//                 <h4 className="text-danger">Wide Network</h4>
//                 <p>Our blood bank operates across multiple cities.</p>
//               </div>
//             </div>

//             <div className="col-6 mt-3 bg-success">
//                 <h2 className="mt-4">About Us</h2>
//                 <p>LifeSaver Blood Bank is dedicated to saving lives by providing a secure and sufficient blood supply to patients in need. We believe in the power of community and the importance of giving back.</p>
//             </div>
//             <div className="col-6 mt-3 ">
//                 {/* <h1>hiii</h1> */}
//                 <img src="/" className="test" alt="image..." />
//             </div>

//             <div className="col-12 mt-4">
//                 <h1 className="text-danger">What Our Donors Say</h1>
//             </div>
//             <div className="col-3 offset-3 bg-info py-3 rounded">
//                 <h5>“LifeSaver Blood Bank made the process of donating blood seamless and rewarding!”</h5>
//                 <h4 className="text-danger">- Ananya Roy</h4>
//             </div>
//             <div className="col-3 bg-info py-3 rounded ms-3">
//                 <h5>“LifeSaver Blood Bank made the process of donating blood seamless and rewarding!”</h5>
//                 <h4 className="text-danger">- Ananya Roy</h4>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

import React from "react";
import "../App.css";
import pic from '../assets/Donate_Blood.jpg';
import pic1 from '../assets/About_Us.webp'; 
export default function Home() {
  return (
    <>
      <div className="containerfluid">
        {/* Hero Section */}
        <div className="row hero-section align-items-center">
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="hero-title">Donate Blood, Save Lives</h1>
            <p className="hero-subtitle">
              A single drop can make a world of difference. Join our mission to
              save lives.
            </p>
            <button type="button" className="btn hero-button">
              Learn More
            </button>
          </div>
          <div className="col-lg-6 text-center">
            <img
              src={pic}
              alt="Donate Blood"
              style={{
              height:"300px",
              width:"600px"
            }}
              className="hero-image"

            />
          </div>
        </div>

        {/* Features Section */}
        <div className="container features-section text-center mt-5">
          <h2 className="section-title">Why Choose LifeSaver Blood Bank?</h2>
          <div className="row mt-4">
            <div className="col-md-4 feature-box">
              <i className="fas fa-tint feature-icon"></i>
              <h4 className="feature-title">24/7 Availability</h4>
              <p>We are here when you need us the most.</p>
            </div>
            <div className="col-md-4 feature-box">
              <i className="fas fa-shield-alt feature-icon"></i>
              <h4 className="feature-title">Safe & Secure</h4>
              <p>Prioritizing safety and hygiene in all practices.</p>
            </div>
            <div className="col-md-4 feature-box">
              <i className="fas fa-network-wired feature-icon"></i>
              <h4 className="feature-title">Wide Network</h4>
              <p>Connecting donors and recipients across cities.</p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="container about-section mt-5">
          <div className="row align-items-center">
            <div className="col-lg-6 about-text">
              <h2>About Us</h2>
              <p>
                LifeSaver Blood Bank is a trusted organization dedicated to
                providing a secure and sufficient blood supply to those in need.
                We believe in the power of community and the importance of
                giving back.
              </p>
            </div>
            <div className="col-lg-6 text-center">
              <img
                src={pic1}
                className="about-image"
                alt="About Us"
                style={{
              height:"300px",
              width:"600px"
            }}
              />
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="container testimonials-section mt-5">
          <h2 className="section-title text-center">What Our Donors Say</h2>
          <div className="row justify-content-center mt-4">
            <div className="col-md-5 testimonial-box">
              <p>
                “LifeSaver Blood Bank made the process of donating blood simple
                and fulfilling!”
              </p>
              <h5>- Ananya Roy</h5>
            </div>
            <div className="col-md-5 testimonial-box">
              <p>
                “Quick and reliable service when I needed blood for a family
                emergency.”
              </p>
              <h5>- Ravi Sharma</h5>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
