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
import awsConfig from "../aws-config";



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

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError("");
  //   setMessage("");

  //   if (!selectedFiles.length) {
  //     setError("Please select at least one file.");
  //     return;
  //   }

  //   try {
  //     for (const file of selectedFiles) {
  //       const base64 = await convertToBase64(file);
  //       const fileType = file.type.split("/")[0]; // e.g. "image"
  //       const fileName = `images/${file.name}`;
  //       const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";


  //       const res = await uploadBase64(base64, fileName, fileType, uploadedBy);
  //       console.log("Upload response:", res);
  //     }

  //     setMessage(`Successfully uploaded ${selectedFiles.length} file(s)!`);
  //     setSelectedFiles([]);
  //     e.target.reset();
  //   } catch (err) {
  //     console.error(err);
  //     setError("Upload failed: " + (err.message || "Unknown error"));
  //   }
  // };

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
        const fileType = file.type.split("/")[0]; // image or video
        const fileName = file.name;
        const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";
  
        if (fileType === "image") {
          // Upload image using base64 flow
          const base64 = await convertToBase64(file);
          await uploadBase64(base64, `images/${fileName}`, fileType, uploadedBy);
          console.log("Image uploaded via base64:", fileName);
        } else if (fileType === "video") {
          // Upload video using presigned URL flow
          const params = new URLSearchParams({
            fileName: `videos/${fileName}`,
            contentType: file.type,
            uploadedBy: uploadedBy
          });
  
          const resp = await fetch(`${awsConfig.apiBaseUrl}/GeneratePresignedUrl?${params}`);
          const data = await resp.json();
          const { uploadUrl } = data;
  
          await fetch(uploadUrl, {
            method: "PUT",
            headers: {
              "Content-Type": file.type
            },
            body: file
          });
  
          console.log("Video uploaded via presigned URL:", fileName);
        } else {
          console.warn("Unsupported file type:", file.type);
        }
      }
  
      setMessage(`Successfully uploaded ${selectedFiles.length} file(s).`);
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
            accept="image/*,video/*"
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
