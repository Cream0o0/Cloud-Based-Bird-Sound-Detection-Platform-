// client/src/components/Home.js

// import React from "react";

// export default function Home() {
//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h2>Home Page (stub) – Welcome!</h2>
//     </div>
//   );
// }



// client/src/components/Home.js

// import React from "react";
// import { Link } from "react-router-dom";

// export default function Home() {
//   return (
//     <div style={{ maxWidth: 600, margin: "50px auto", textAlign: "center" }}>
//       <h2>Welcome to BirdTag!</h2>
//       <p>Select an action below:</p>

//       <ul style={{ listStyle: "none", padding: 0, marginTop: 20 }}>
//         <li style={{ margin: 10 }}>
//           <Link to="/upload">Upload Images</Link>
//         </li>
//         <li style={{ margin: 10 }}>
//           <Link to="/search">Search Images</Link>
//         </li>
//         <li style={{ margin: 10 }}>
//           <Link to="/modify-tags">Modify Tags</Link>
//         </li>
//         <li style={{ margin: 10 }}>
//           <Link to="/delete-files">Delete Files</Link>
//         </li>
//         <li style={{ margin: 10 }}>
//           <Link to="/subscribe">Subscribe to a Tag</Link>
//         </li>
//         <li style={{ margin: 10 }}>
//           <Link to="/fullimage">View Full Image (manual)</Link>
//           <br />
//           <small>(You’ll need to pass a `?thumbnailURL=` query param.)</small>
//         </li>
//       </ul>
//     </div>
//   );
// }




import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "react-oidc-context";

export default function Home() {
  const auth = useAuth();
  return (
    <div style={{ maxWidth: 600, margin: "50px auto", textAlign: "center" }}>
      <h2>Welcome to BirdTag!</h2>
      <p>Select an action below:</p>

      <ul style={{ listStyle: "none", padding: 0, marginTop: 20 }}>
        <li style={{ margin: 10 }}>
          <Link to="/upload">Upload Images</Link>
        </li>
        <li style={{ margin: 10 }}>
          <Link to="/search">Search Images</Link>
        </li>
        <li style={{ margin: 10 }}>
          <Link to="/modify-tags">Modify Tags</Link>
        </li>
        <li style={{ margin: 10 }}>
          <Link to="/delete-files">Delete Files</Link>
        </li>
        <li style={{ margin: 10 }}>
          <Link to="/subscribe">Subscribe to a Tag</Link>
        </li>
        <li style={{ margin: 10 }}>
           <Link to="/voice-detect">Submit Voice File</Link>
        </li>
        <li style={{ margin: 10 }}>
          <Link to="/list-files">View All Files</Link>
        </li>
        <li style={{ margin: 10 }}>
          <Link to="/fullimage">View Full Image (manual)</Link>
          <br />
          <small>(You’ll need to pass a `?thumbnailURL=` query param.)</small>
        </li>
        {/* <li style={{ margin: 10 }}>
          <button onClick={() => auth.signinRedirect()}>Sign in</button>
        </li> */}
      </ul>
      <div style={{ textAlign: 'center'}}>
        <pre> Hello: {typeof(auth.user?.profile.email)} </pre>
        <pre> ID Token: {auth.user?.id_token} </pre>
        <pre> Access Token: {auth.user?.access_token} </pre>
        <pre> Refresh Token: {auth.user?.refresh_token} </pre>
      </div>
    </div>
  );
}
