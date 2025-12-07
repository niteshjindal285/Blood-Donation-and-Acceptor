// import React from "react";

// export default function About(){
//     return(
//         <>
//             <div className="container">
//                 <div className="row text-center">
//                     <div className="col-12 bg-info mt-5 py-4">
//                         <h1>About LifeSaver Blood Bank</h1>
//                         <h3>Dedicated to Saving Lives with Every Donation</h3>
//                     </div>

//                     <div className="col-6 bg-danger">
//                         <img src="/" alt="image..." />
//                     </div>
//                     <div className="col-6 bg-success">
//                         <h5 className="text-danger">Our Mission</h5>
//                         <p>At LifeSaver Blood Bank, our mission is to ensure that every patient has access to safe and reliable blood when they need it most. We strive to foster a community where blood donation is seen as a noble and vital service to humanity.</p>
//                     </div>
//                     <div className="col-6 bg-success">
//                         <h5 className="text-danger">Our History</h5>
//                         <p>Founded in 2010, LifeSaver Blood Bank began with a simple vision: to save lives by making blood donation accessible and safe. Over the years, we've expanded our reach and now operate across multiple locations, facilitating life-saving donations for thousands of individuals.</p>
//                     </div>
//                     <div className="col-6 bg-danger">
//                         <img src="/" alt="image..." />
//                     </div>
//                     <div className="col-6 bg-danger">
//                         <img src="/" alt="image..." />
//                     </div>
//                     <div className="col-6 bg-success">
//                         <h5 className="text-danger">Our Impact</h5>
//                         <p>With over 100,000 successful blood donations, LifeSaver Blood Bank has saved countless lives. We continue to expand our network, partnering with hospitals and healthcare providers to ensure that blood is always available during emergencies.</p>
//                     </div>
//                     <div className="col-6 bg-success">
//                         <h5 className="text-danger">Meet the Team</h5>
//                         <p>Our dedicated team works tirelessly to ensure the smooth operation of the blood bank, organizing donation camps and managing blood supplies. We believe that together, we can make a difference in the lives of others.</p>
//                     </div>
//                     <div className="col-6 bg-danger">
//                         <img src="/" alt="image..." />
//                     </div>
//                 </div>
//             </div>
//         </>
//     )
// }




import React from "react";
import "../App.css";
import pic from '../assets/Mission.webp';
import pic2 from '../assets/History.webp';
import pic3 from '../assets/Impact.webp';
import pic4 from '../assets/Meet_the_Team.webp'


export default function About() {
  return (
    <> 
      <div className="containerfluid about-container">
        <div className="row text-center">
          {/* Title Section */}
          <div className="col-12 about-header py-4">
            <h1>About LifeSaver Blood Bank</h1>
            <h3>Dedicated to Saving Lives with Every Donation</h3>
          </div>

          {/* Mission Section */}
          <div className="col-lg-6 about-image-container">
            {/* <img src="/images/mission.jpg" alt="Mission" className="about-image" /> */}
            <img src={pic} alt="Mission"  style={{
              height:"300px",
              width:"600px",
              
            }}
           />
          </div>
          <div className="col-lg-6 about-content">
            <h5>Our Mission</h5>
            <p>
              At LifeSaver Blood Bank, our mission is to ensure that every
              patient has access to safe and reliable blood when they need it
              most. We strive to foster a community where blood donation is
              seen as a noble and vital service to humanity.
            </p>
          </div>

          {/* History Section */}
          <div className="col-lg-6 about-content">
            <h5>Our History</h5>
            <p>
              Founded in 2010, LifeSaver Blood Bank began with a simple vision:
              to save lives by making blood donation accessible and safe. Over
              the years, we've expanded our reach and now operate across
              multiple locations, facilitating life-saving donations for
              thousands of individuals.
            </p>
          </div>
          <div className="col-lg-6 about-image-container">
            {/* <img src="/images/history.jpg" alt="History" className="about-image" /> */}
            <img src={pic2} alt="History"  style={{
              height:"300px",
              width:"600px"
            }} />
          </div>

          {/* Impact Section */}
          <div className="col-lg-6 about-image-container">
            {/* <img src="/images/impact.jpg" alt="Impact" className="about-image" /> */}
            <img src={pic3} alt="Impact" style={{
              height:"300px",
              width:"600px"
            }}/>
          </div>
          <div className="col-lg-6 about-content">
            <h5>Our Impact</h5>
            <p>
              With over 100,000 successful blood donations, LifeSaver Blood
              Bank has saved countless lives. We continue to expand our network,
              partnering with hospitals and healthcare providers to ensure that
              blood is always available during emergencies.
            </p>
          </div>

          {/* Team Section */}
          <div className="col-lg-6 about-content">
            <h5>Meet the Team</h5>
            <p>
              Our dedicated team works tirelessly to ensure the smooth operation
              of the blood bank, organizing donation camps and managing blood
              supplies. We believe that together, we can make a difference in
              the lives of others.
            </p>
          </div>
          <div className="col-lg-6 about-image-container">
            {/* <img src="/images/team.jpg" alt="Team" className="about-image" /> */}
            <img src={pic4} alt="Team" style={{
              height:"300px",
              width:"600px"
            }}/>
          </div>
        </div>
      </div>
    </>
  );
}
