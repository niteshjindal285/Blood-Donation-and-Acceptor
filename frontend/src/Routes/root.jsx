// import { Route, Routes } from 'react-router-dom';
// import { ProtectedRoute, PublicRoute } from '../Helpers';
// import { Navigate } from 'react-router-dom';
// import Login from '../Session/Login';
// import RegisterDonor from '../Session/RegisterDonor';
// import RegisterAcceptors from '../Session/RegisterAcceptors';
// import { Urls } from './url';
// // import Header from '../Components/Header';
// export function Routers() {
//   return (
//     <>
//       <Routes>
//         <Route path="/" element={<PublicRoute />}>
//           <Route path="/" element={<Navigate replace to="/Login" />} />
//           <Route path="/Login" element={<Login />} />
//           <Route path="/registerAcceptor" element={<RegisterAcceptors />} />
//           <Route path="/registerDonor" element={<RegisterDonor />} />
//         </Route>

//         <Route path="/" element={<ProtectedRoute />}>
//          <Route element={<RegisterAcceptors/>}>
//           {Urls?.map(({ path, page }) => {
//             return <Route path={path} element={page} key={path} />;
//           })}
//          </Route>
          
//          </Route>
//       </Routes>
//     </>
//   );
// }
