// import React, { useState } from "react";
// import { useAuth } from "react-oidc-context";
// import awsConfig from "../aws-config";
// import Navbar from "./Navbar"; 

// export default function VoiceDetectPage() {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [result, setResult] = useState("");
//   const [error, setError] = useState("");
//   const [s3Key, setS3Key] = useState("");
//   const auth = useAuth();

//   const handleFileChange = (e) => {
//     setSelectedFile(e.target.files[0]);
//     setError("");
//     setResult("");
//     setS3Key("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setResult("");
//     setS3Key("");

//     if (!selectedFile) {
//       setError("Please select a voice file.");
//       return;
//     }

//     try {
//       const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";
//       const fileName = `audio/${selectedFile.name}`;
//       const params = new URLSearchParams({
//         fileName,
//         contentType: selectedFile.type,
//         uploadedBy,
//       });

//       const resp = await fetch(`${awsConfig.apiBaseUrl}/GeneratePresignedUrl?${params}`);
//       const data = await resp.json();
//       const { uploadUrl, s3Key } = data;

//       if (!uploadUrl || !s3Key) {
//         throw new Error("Invalid presigned URL response");
//       }

//       await fetch(uploadUrl, {
//         method: "PUT",
//         headers: {
//           "Content-Type": selectedFile.type,
//           "x-amz-meta-uploaded_by": uploadedBy,
//         },
//         body: selectedFile,
//       });

//       setS3Key(s3Key);
//       setResult("✅ File uploaded! Detecting bird species...");

//       setTimeout(() => {
//         checkDetectionResult(s3Key);
//       }, 6000);
//     } catch (err) {
//       console.error(err);
//       setError("Upload failed: " + (err.message || "Unknown error"));
//     }
//   };

//   const checkDetectionResult = async (s3Key) => {
//     try {
//       const resp = await fetch(`${awsConfig.apiBaseUrl}/lookup-audio-tags?fileName=${encodeURIComponent(s3Key)}`);
//       const data = await resp.json();

//       if (data.tags && data.tags.length > 0) {
//         setResult(`✅ Detected bird: ${data.tags.join(", ")}`);
//       } else {
//         setError("Detection failed: No tags found.");
//       }
//     } catch (err) {
//       console.error(err);
//       setError("Detection failed: " + (err.message || "Unknown error"));
//     }
//   };

//   return (
//     <>
//       <Navbar /> {/* ✅ Show navbar on this page */}
//       <div style={{ maxWidth: 500, margin: "50px auto" }}>
//         <h2>Bird Voice Detection</h2>

//         <form onSubmit={handleSubmit}>
//           <div style={{ marginBottom: 20 }}>
//             <input type="file" accept="audio/*" onChange={handleFileChange} />
//           </div>
//           <button type="submit" style={{ width: "100%" }}>
//             Submit Voice
//           </button>
//         </form>

//         {error && <p style={{ color: "red" }}>{error}</p>}
//         {result && (
//           <div style={{ color: "green", marginTop: 15 }}>
//             <p>{result}</p>
//             {s3Key && (
//               <p style={{ fontSize: 12, color: "#555" }}>
//                 S3 Key: <code>{s3Key}</code>
//               </p>
//             )}
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

import React, { useState } from "react";
import { useAuth } from "react-oidc-context";
import awsConfig from "../aws-config";
import Navbar from "./Navbar";

export default function VoiceDetectPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [s3Key, setS3Key] = useState("");
  const auth = useAuth();

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setError("");
    setResult("");
    setS3Key("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult("");
    setS3Key("");

    if (!selectedFile) {
      setError("Please select a voice file.");
      return;
    }

    try {
      const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";
      const fileName = `audio/${selectedFile.name}`;
      const params = new URLSearchParams({
        fileName,
        contentType: selectedFile.type,
        uploadedBy,
      });

      const resp = await fetch(`${awsConfig.apiBaseUrl}/GeneratePresignedUrl?${params}`);
      const data = await resp.json();
      const { uploadUrl, s3Key } = data;

      if (!uploadUrl || !s3Key) {
        throw new Error("Invalid presigned URL response");
      }

      await fetch(uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": selectedFile.type,
          "x-amz-meta-uploaded_by": uploadedBy,
        },
        body: selectedFile,
      });

      setS3Key(s3Key);
      setResult("✅ File uploaded! Detecting bird species...");

      setTimeout(() => {
        checkDetectionResult(s3Key);
      }, 6000);
    } catch (err) {
      console.error(err);
      setError("Upload failed: " + (err.message || "Unknown error"));
    }
  };

  const checkDetectionResult = async (s3Key) => {
    try {
      const resp = await fetch(`${awsConfig.apiBaseUrl}/lookup-audio-tags?fileName=${encodeURIComponent(s3Key)}`);
      const data = await resp.json();

      if (data.tags && data.tags.length > 0) {
        setResult(`✅ Detected bird: ${data.tags.join(", ")}`);
      } else {
        setError("Detection failed: No tags found.");
      }
    } catch (err) {
      console.error(err);
      setError("Detection failed: " + (err.message || "Unknown error"));
    }
  };

  
  
  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 600, margin: "50px auto", fontFamily: "Segoe UI, sans-serif" }}>
        <h2 style={{ fontSize: "1.8rem", marginBottom: 20 }}>Bird Voice Detection</h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontWeight: "bold" }}>Choose an audio file:</label>
            <input
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              style={{
                display: "block",
                marginTop: 8,
                padding: 8,
                borderRadius: 6,
                border: "1px solid #ccc",
                width: "100%"
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              backgroundColor: "#2980b9",
              color: "white",
              padding: "12px",
              fontSize: "1rem",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Submit Voice
          </button>
        </form>

        {error && (
          <p style={{ color: "red", marginTop: 20 }}>{error}</p>
        )}

        {result && (
          <div style={{ color: "green", marginTop: 20 }}>
            <p>{result}</p>
            {/* {s3Key && (
              <p style={{ fontSize: 12, color: "#555" }}>
                S3 Key: <code>{s3Key}</code>
              </p>
            )} */}
          </div>
        )}
      </div>
    </>
  );
}


