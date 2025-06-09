// client/src/components/UploadPage.js

// import React from "react";

// export default function UploadPage() {
//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h2>Upload Page (stub)</h2>
//     </div>
//   );
// }

// client/src/components/UploadPage.js

// import React, { useState } from "react";
// // If you add an uploadFiles() function in api.js, import it here.
// // For now, we’ll simulate uploading by showing a “success” message.
// import { getCurrentUserToken } from "../utils/auth";

// export default function UploadPage() {
//   const [selectedFiles, setSelectedFiles] = useState([]);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   const handleFileChange = (e) => {
//     setSelectedFiles(Array.from(e.target.files));
//     setMessage("");
//     setError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     if (!selectedFiles.length) {
//       setError("Please select at least one file.");
//       return;
//     }

//     try {
//       // Example: If you add a real uploadFiles() stub later:
//       // await uploadFiles(selectedFiles);
//       // For now, we’ll just pretend:
//       await new Promise((r) => setTimeout(r, 1000));

//       setMessage(`Successfully “uploaded” ${selectedFiles.length} file(s)!`);
//       setSelectedFiles([]);
//       // Clear the file input
//       e.target.reset();
//     } catch (err) {
//       setError("Upload failed: " + (err.message || "Unknown error"));
//     }
//   };

//   return (
//     <div style={{ maxWidth: 500, margin: "50px auto" }}>
//       <h2>Upload Images</h2>

//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {message && <p style={{ color: "green" }}>{message}</p>}

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 20 }}>
//           <input
//             type="file"
//             multiple
//             accept="image/*"
//             onChange={handleFileChange}
//           />
//         </div>
//         <button type="submit" style={{ width: "100%" }}>
//           Upload
//         </button>
//       </form>
//     </div>
//   );
// }

import React, { useState } from "react";
import { uploadBase64 } from "../utils/api";
import { useAuth } from "react-oidc-context";


export default function UploadPage() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const auth = useAuth();


  const handleFileChange = (e) => {
    setSelectedFiles(Array.from(e.target.files));
    setMessage("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!selectedFiles.length) {
      setError("Please select at least one file.");
      return;
    }

    try {
      for (const file of selectedFiles) {
        const base64 = await convertToBase64(file);
        const fileType = file.type.split("/")[0]; // e.g. "image"
        const fileName = `images/${file.name}`;
        const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";


        const res = await uploadBase64(base64, fileName, fileType, uploadedBy);
        console.log("Upload response:", res);
      }

      setMessage(`Successfully uploaded ${selectedFiles.length} file(s)!`);
      setSelectedFiles([]);
      e.target.reset();
    } catch (err) {
      console.error(err);
      setError("Upload failed: " + (err.message || "Unknown error"));
    }
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto" }}>
      <h2>Upload Images</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 20 }}>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
          />
        </div>
        <button type="submit" style={{ width: "100%" }}>
          Upload
        </button>
      </form>
    </div>
  );
}
