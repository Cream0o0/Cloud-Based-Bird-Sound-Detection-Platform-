// client/src/components/Home.js

// import React from "react";
// import { Link } from "react-router-dom";
// //import { useAuth } from "react-oidc-context";

// export default function Home() {
//   //const auth = useAuth();
//   return (
//     <div style={{ maxWidth: 600, margin: "50px auto", textAlign: "center" }}>
//       <h2>Welcome to BirdTag!</h2>
//       <p>Select an action below:</p>

//       <ul style={{ listStyle: "none", padding: 0, marginTop: 20 }}>
//         <li style={{ margin: 10 }}>
//           <Link to="/upload">Upload Images/VDO</Link>
//         </li>
//         <li style={{ margin: 10 }}>
//           <Link to="/search">Search Images/VDO</Link>
//         </li>
//         <li style={{ margin: 10 }}>
//           <Link to="/modify-tags">Modify Tags</Link>
//         </li>
//         <li style={{ margin: 10 }}>
//           <Link to="/delete-files">Delete Files</Link>
//         </li>
//         {/* <li style={{ margin: 10 }}>
//           <Link to="/subscribe">Subscribe to a Tag</Link>
//         </li> */}
//         <li style={{ margin: 10 }}>
//            <Link to="/voice-detect">Submit Voice File</Link>
//         </li>
//         <li style={{ margin: 10 }}>
//           <Link to="/list-files">View All Files</Link>
//         </li>
//         {/* <li style={{ margin: 10 }}>
//           <Link to="/fullimage">View Full Image (manual)</Link>
//           <br />
//           <small>(You’ll need to pass a `?thumbnailURL=` query param.)</small>
//         </li> */}
//         {/* <li style={{ margin: 10 }}>
//           <button onClick={() => auth.signinRedirect()}>Sign in</button>
//         </li> */}
//       </ul>
//       {/* <div style={{ textAlign: 'center'}}>
//         <pre> Hello: {typeof(auth.user?.profile.email)} </pre>
//         <pre> ID Token: {auth.user?.id_token} </pre>
//         <pre> Access Token: {auth.user?.access_token} </pre>
//         <pre> Refresh Token: {auth.user?.refresh_token} </pre>
//       </div> */}
//     </div>
//   );
// }


import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const actions = [
    { label: "Upload Images/VDO", path: "/upload" },
    { label: "Search Images/VDO", path: "/search" },
    { label: "Modify Tags", path: "/modify-tags" },
    { label: "Delete Files", path: "/delete-files" },
    { label: "Submit Voice File", path: "/voice-detect" },
    { label: "View All Files", path: "/list-files" },
  ];

  return (
    <div style={{ maxWidth: 700, margin: "50px auto", textAlign: "center" }}>
      <h1 style={{ fontSize: "2.2em", marginBottom: "0.5em" }}>Welcome to BirdTag!</h1>
      <p style={{ fontSize: "1.1em", color: "#555" }}>Select an action below:</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {actions.map((action, idx) => (
          <Link
            key={idx}
            to={action.path}
            style={{
              background: "#f0f4f8",
              padding: "20px",
              borderRadius: "12px",
              textDecoration: "none",
              color: "#333",
              fontWeight: "600",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              transition: "all 0.2s ease-in-out",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#e0ebf1")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#f0f4f8")}
          >
            {action.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
