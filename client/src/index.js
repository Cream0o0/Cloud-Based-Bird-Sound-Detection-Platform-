// // client/src/index.js

// import React from "react";
// import ReactDOM from "react-dom";
// import "./index.css";
// import App from "./App";


// ReactDOM.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
//   document.getElementById("root")
// );


// // index.js
// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App";
// import { AuthProvider } from "react-oidc-context";

// const cognitoAuthConfig = {
//   authority: "https://cognito-idp.ap-southeast-2.amazonaws.com/ap-southeast-2_HqOM45LMV",
//   client_id: "3c2adnk7c8s5r8tmlb979ps2v9",
//   redirect_uri: "http://localhost:3000/",
//   response_type: "code",
//   scope: "email openid phone",
// };

// const root = ReactDOM.createRoot(document.getElementById("root"));

// // wrap the application with AuthProvider
// root.render(
//   <React.StrictMode>
//     <AuthProvider {...cognitoAuthConfig}>
//       <App />
//     </AuthProvider>
//   </React.StrictMode>
// );


// client/src/index.js

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "react-oidc-context";

// dynamically pick up the current origin (http://localhost:3000 or https://staging.d1mfyiyb46gt4.amplifyapp.com)
const redirectUri = window.location.origin + "/";

const cognitoAuthConfig = {
  authority: "https://cognito-idp.ap-southeast-2.amazonaws.com/ap-southeast-2_HqOM45LMV",
  client_id: "3c2adnk7c8s5r8tmlb979ps2v9",
  redirect_uri: redirectUri,
  post_logout_redirect_uri: redirectUri,
  response_type: "code",
  scope: "email openid phone",
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthProvider {...cognitoAuthConfig}>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
