// import React from "react";

// export default function Contact() {
//   return (
//     <>
//       <div className="container">
//         <div className="row text-center">
//           <div className="col-12 bg-primary py-5">
//             <h1>Contact LifeSaver Blood Bank</h1>
//             <p>We are here to assist you. Get in touch with us today!</p>
//           </div>
//           <div className="col-12">
//             <h2 className="text-danger">Our Contact Information</h2>
//           </div>

//           <div className="col-3 offset-1 bg-info py-3">
//             <h3 className="text-danger">Email</h3>
//             <p>bloodbank@gmail.com</p>
//           </div>
//           <div className="col-3 mx-4 bg-info py-3">
//             <h3 className="text-danger">Phone</h3>
//             <p>+91-123456789</p>
//           </div>
//           <div className="col-3 bg-info py-3">
//             <h3 className="text-danger">Address</h3>
//             <p>Jaipur City</p>
//           </div>

//           <div className="col-12 text-danger mt-5">
//             <h2>Send Us A Message</h2>
//             </div> 
//             <div className="col-6 text-danger m-auto bg-secondary">
//             <form>
//               <div class="mb-3 text-start">
//                 <label for="exampleInputEmail1" class="form-label">
//                   Name
//                 </label>
//                 <input
//                   type="text"
//                   class="form-control"
//                   id="exampleInputEmail1"
//                   aria-describedby="emailHelp"
//                 />
//                 {/* <div id="emailHelp" class="form-text">
//                   We'll never share your email with anyone else.
//                 </div> */}
//               </div>
//               <div class="mb-3 text-start">
//                 <label for="exampleInputEmail1" class="form-label">
//                   Email address
//                 </label>
//                 <input
//                   type="email"
//                   class="form-control"
//                   id="exampleInputEmail1"
//                   aria-describedby="emailHelp"
//                 />
//                 {/* <div id="emailHelp" class="form-text">
//                   We'll never share your email with anyone else.
//                 </div> */}
//               </div>
//               <div class="mb-3 text-start">
//                 <label for="exampleInputPassword1" class="form-label">
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   class="form-control"
//                   id="exampleInputPassword1"
//                 />
//               </div>
//               {/* <div class="mb-3 form-check">
//                 <input
//                   type="checkbox"
//                   class="form-check-input"
//                   id="exampleCheck1"
//                 />
//                 <label class="form-check-label" for="exampleCheck1">
//                   Check me out
//                 </label>
//               </div> */}
//               <button type="submit" class="btn btn-primary">
//                 Submit
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

import React from "react";
import "../App.css";

export default function Contact() {
  return (
    <>
      <div className="containerfluid contact-container">
        <div className="row text-center">
          {/* Header Section */}
          <div className="col-12 contact-header py-5">
            <h1>Contact LifeSaver Blood Bank</h1>
            <p>We are here to assist you. Get in touch with us today!</p>
          </div>

          {/* Contact Information */}
          <div className="col-12">
            <h2 className="section-title">Our Contact Information</h2>
          </div>

          <div className="col-lg-3 col-md-6 contact-info-card">
            <h3>Email</h3>
            <p>bloodbank@gmail.com</p>
          </div>
          <div className="col-lg-3 col-md-6 contact-info-card">
            <h3>Phone</h3>
            <p>+91-123456789</p>
          </div>
          <div className="col-lg-3 col-md-6 contact-info-card">
            <h3>Address</h3>
            <p>Jaipur City</p>
          </div>

          {/* Form Section */}
          <div className="col-12 mt-5">
            <h2 className="section-title">Send Us A Message</h2>
          </div>
          <div className="col-lg-8 col-md-10 form-container m-auto">
            <form>
              <div className="mb-3 text-start">
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <input type="text" className="form-control" id="name" />
              </div>
              <div className="mb-3 text-start">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input type="email" className="form-control" id="email" />
              </div>
              <div className="mb-3 text-start">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  className="form-control"
                  id="message"
                  rows="4"
                ></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Submit</button>
              {/* <button type="submit" className="btn custom-btn">
                Submit
              </button> */}
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
