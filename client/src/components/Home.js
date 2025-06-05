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

import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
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
          <Link to="/fullimage">View Full Image (manual)</Link>
          <br />
          <small>(You’ll need to pass a `?thumbnailURL=` query param.)</small>
        </li>
      </ul>
    </div>
  );
}
