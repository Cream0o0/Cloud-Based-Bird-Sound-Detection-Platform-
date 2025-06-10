// // import React, { useEffect, useState } from "react";
// // import awsConfig from "../aws-config";

// // export default function ListAllFilesPage() {
// //   const [files, setFiles] = useState([]);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     fetch(`${awsConfig.apiBaseUrl}/list-all-files`)
// //       .then((res) => res.json())
// //       .then((data) => {
// //         try {
// //           const parsed = typeof data.body === "string" ? JSON.parse(data.body) : data.body;
// //           setFiles(parsed);
// //         } catch (err) {
// //           console.error("JSON parsing failed", err);
// //           setError("Failed to parse data.");
// //         }
// //       })
// //       .catch((err) => {
// //         console.error("Fetch failed", err);
// //         setError("Could not load files.");
// //       });
// //   }, []);

// //   return (
// //     <div style={{ maxWidth: 800, margin: "50px auto" }}>
// //       <h2>All Files in DynamoDB</h2>
// //       {error && <p style={{ color: "red" }}>{error}</p>}
// //       <ul>
// //         {files.map((file) => (
// //           <li key={file.file_id} style={{ marginBottom: 20 }}>
// //             <div><strong>File Name:</strong> {file.file_name}</div>
// //             <div><strong>Type:</strong> {file.file_type}</div>
// //             <div><strong>Uploaded By:</strong> {file.uploaded_by}</div>
// //             <div><strong>Upload Time:</strong> {file.upload_time}</div>
// //             {file.thumbnail_url && (
// //               <div>
// //                 <strong>Thumbnail:</strong><br />
// //                 <img src={file.thumbnail_url} alt="Thumbnail" style={{ maxWidth: 200 }} />
// //               </div>
// //             )}
// //             <div>
// //               <strong>Tags:</strong>{" "}
// //               {(file.tags || []).map((tag, i) => (
// //                 <span key={i}>{tag.name}{i < file.tags.length - 1 ? ", " : ""}</span>
// //               ))}
// //             </div>
// //           </li>
// //         ))}
// //       </ul>
// //     </div>
// //   );
// // }

// import React, { useEffect, useState } from "react";
// import awsConfig from "../aws-config";

// export default function ListAllFilesPage() {
//   const [files, setFiles] = useState([]);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetch(`${awsConfig.apiBaseUrl}/list-all-files`)
//       .then((res) => res.json())
//       .then((data) => {
//         try {
//           const parsed = typeof data.body === "string" ? JSON.parse(data.body) : data.body;
//           setFiles(parsed);
//         } catch (err) {
//           console.error("JSON parsing failed", err);
//           setError("Failed to parse data.");
//         }
//       })
//       .catch((err) => {
//         console.error("Fetch failed", err);
//         setError("Could not load files.");
//       });
//   }, []);

//   return (
//     <div style={{ maxWidth: 1000, margin: "50px auto", padding: "20px" }}>
//       <h2 style={{ textAlign: "center" }}>All Files in DynamoDB</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
//         {files.map((file) => (
//           <div key={file.file_id} style={{
//             border: "1px solid #ccc",
//             borderRadius: "10px",
//             padding: "15px",
//             width: "300px",
//             boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
//           }}>
//             <div><strong>File ID:</strong> {file.file_id}</div>
//             <div><strong>File Name:</strong> {file.file_name}</div>
//             <div><strong>Type:</strong> {file.file_type}</div>
//             <div><strong>Uploaded By:</strong> {file.uploaded_by}</div>
//             <div><strong>Upload Time:</strong> {file.upload_time}</div>
//             {file.thumbnail_url && file.file_type === "image" && (
//               <div style={{ marginTop: 10 }}>
//                 <img src={file.thumbnail_url} alt="Thumbnail" style={{ maxWidth: "100%", borderRadius: "8px" }} />
//               </div>
//             )}
//             {file.file_type === "audio" || file.file_type === "video" ? (
//               <div style={{ marginTop: 10 }}>
//                 <a href={`https://${file.s3_url.replace("s3://", "")}`} target="_blank" rel="noopener noreferrer">
//                   View/Download {file.file_type}
//                 </a>
//               </div>
//             ) : null}
//             <div style={{ marginTop: 10 }}>
//               <strong>Tags:</strong>{" "}
//               {(file.tags || []).map((tag, i) => (
//                 <span key={i}>{tag.name}{i < file.tags.length - 1 ? ", " : ""}</span>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import awsConfig from "../aws-config";

// export default function ListAllFilesPage() {
//   const [files, setFiles] = useState([]);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetch(`${awsConfig.apiBaseUrl}/list-all-files`)
//       .then((res) => res.json())
//       .then((data) => {
//         try {
//           const parsed = typeof data.body === "string" ? JSON.parse(data.body) : data.body;
//           setFiles(parsed);
//         } catch (err) {
//           console.error("JSON parsing failed", err);
//           setError("Failed to parse data.");
//         }
//       })
//       .catch((err) => {
//         console.error("Fetch failed", err);
//         setError("Could not load files.");
//       });
//   }, []);

//   return (
//     <div style={{ maxWidth: 1000, margin: "50px auto", padding: "20px" }}>
//       <h2 style={{ textAlign: "center" }}>All Files in DynamoDB</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
//         {files.map((file) => (
//           <div key={file.file_id} style={{
//             border: "1px solid #ccc",
//             borderRadius: "10px",
//             padding: "15px",
//             width: "300px",
//             boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
//           }}>
//             <div><strong>File ID:</strong> {file.file_id}</div>
//             <div><strong>File Name:</strong> {file.file_name}</div>
//             <div><strong>Type:</strong> {file.file_type}</div>
//             <div><strong>Uploaded By:</strong> {file.uploaded_by}</div>
//             <div><strong>Upload Time:</strong> {file.upload_time}</div>
//             {file.thumbnail_url && file.file_type === "image" && (
//               <div style={{ marginTop: 10 }}>
//                 <img src={file.thumbnail_url} alt="Thumbnail" style={{ maxWidth: "100%", borderRadius: "8px" }} />
//               </div>
//             )}
//             {/* {file.file_type === "audio" || file.file_type === "video" ? (
//               <div style={{ marginTop: 10 }}>
//                 <a href={`https://${file.s3_url.replace("s3://", "")}`} target="_blank" rel="noopener noreferrer">
//                   View/Download {file.file_type}
//                 </a>
//               </div>
//             ) : null} */}
//             {(file.file_type === "audio" || file.file_type === "video") && file.s3_url ? (
//                 <div style={{ marginTop: 10 }}>
//                     <a
//                     href={file.s3_url.replace("s3://birdtag-store-media", "https://birdtag-store-media.s3.amazonaws.com")}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     >
//                     View/Download {file.file_type}
//                     </a>
//                 </div>

//             ) : null}
//             <div style={{ marginTop: 10 }}>
//               <strong>Tags:</strong>{" "}
//               {(file.tags || []).map((tag, i) => (
//                 <span key={i}>{tag.name}{i < file.tags.length - 1 ? ", " : ""}</span>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import awsConfig from "../aws-config";
import Navbar from "./Navbar"; // ✅ Add this line

export default function ListAllFilesPage() {
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${awsConfig.apiBaseUrl}/list-all-files`)
      .then((res) => res.json())
      .then((data) => {
        try {
          const parsed = typeof data.body === "string" ? JSON.parse(data.body) : data.body;
          setFiles(parsed);
        } catch (err) {
          console.error("JSON parsing failed", err);
          setError("Failed to parse data.");
        }
      })
      .catch((err) => {
        console.error("Fetch failed", err);
        setError("Could not load files.");
      });
  }, []);

  return (
    <>
      <Navbar /> {/* ✅ Inject navbar at the top */}
      <div style={{ maxWidth: 1000, margin: "50px auto", padding: "20px" }}>
        <h2 style={{ textAlign: "center" }}>All Files in DynamoDB</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
          {files.map((file) => (
            <div
              key={file.file_id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                width: "300px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              }}
            >
              <div><strong>File ID:</strong> {file.file_id}</div>
              <div><strong>File Name:</strong> {file.file_name}</div>
              <div><strong>Type:</strong> {file.file_type}</div>
              <div><strong>Uploaded By:</strong> {file.uploaded_by}</div>
              <div><strong>Upload Time:</strong> {file.upload_time}</div>

              {file.thumbnail_url && file.file_type === "image" && (
                <div style={{ marginTop: 10 }}>
                  <img
                    src={file.thumbnail_url}
                    alt="Thumbnail"
                    style={{ maxWidth: "100%", borderRadius: "8px" }}
                  />
                </div>
              )}

              {(file.file_type === "audio" || file.file_type === "video") && file.s3_url ? (
                <div style={{ marginTop: 10 }}>
                  <a
                    href={file.s3_url.replace("s3://birdtag-store-media", "https://birdtag-store-media.s3.amazonaws.com")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View/Download {file.file_type}
                  </a>
                </div>
              ) : null}

              <div style={{ marginTop: 10 }}>
                <strong>Tags:</strong>{" "}
                {(file.tags || []).map((tag, i) => (
                  <span key={i}>
                    {tag.name}
                    {i < file.tags.length - 1 ? ", " : ""}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
