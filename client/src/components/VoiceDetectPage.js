// import React, { useState } from "react";
// import { useAuth } from "react-oidc-context";
// import awsConfig from "../aws-config";

// export default function VoiceDetectPage() {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [result, setResult] = useState("");
//   const [error, setError] = useState("");
//   const auth = useAuth();

//   const handleFileChange = (e) => {
//     setSelectedFile(e.target.files[0]);
//     setError("");
//     setResult("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setResult("");

//     if (!selectedFile) {
//       setError("Please select a voice file.");
//       return;
//     }

//     try {
//       const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";
//       const fileName = `audio/${uploadedBy}/${selectedFile.name}`;

//       // Request a presigned URL
//       const params = new URLSearchParams({
//         fileName,
//         contentType: selectedFile.type,
//         uploadedBy,
//       });

//       const resp = await fetch(`${awsConfig.apiBaseUrl}/GeneratePresignedUrl?${params}`);
//       const data = await resp.json();
//       const { uploadUrl } = data;

//       // Upload the audio file
//       await fetch(uploadUrl, {
//         method: "PUT",
//         headers: {
//           "Content-Type": selectedFile.type,
//           "x-amz-meta-uploaded_by": uploadedBy
//         },
//         body: selectedFile,
//       });

//       // (Optional) Call your /predict-audio API here
//       // For now, simulate it:
//       setResult("✅ This is likely an Eastern Whipbird");

//     } catch (err) {
//       console.error(err);
//       setError("Upload failed: " + (err.message || "Unknown error"));
//     }
//   };

//   return (
//     <div style={{ maxWidth: 500, margin: "50px auto" }}>
//       <h2>Bird Voice Detection</h2>

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 20 }}>
//           <input
//             type="file"
//             accept="audio/*"
//             onChange={handleFileChange}
//           />
//         </div>
//         <button type="submit" style={{ width: "100%" }}>
//           Submit Voice
//         </button>
//       </form>

//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {result && <p style={{ color: "green" }}>{result}</p>}
//     </div>
//   );
// }


// import React, { useState } from "react";
// import { useAuth } from "react-oidc-context";
// import awsConfig from "../aws-config";

// export default function VoiceDetectPage() {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const auth = useAuth();

//   const handleFileChange = (e) => {
//     setSelectedFile(e.target.files[0]);
//     setMessage("");
//     setError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     if (!selectedFile) {
//       setError("Please select a voice file.");
//       return;
//     }

//     try {
//       const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";
//       const fileKey = `audio/${uploadedBy}/${selectedFile.name}`;

//       // Step 1: Get a pre-signed URL
//       const params = new URLSearchParams({
//         fileName: fileKey,
//         contentType: selectedFile.type,
//         uploadedBy: uploadedBy,
//       });

//       const response = await fetch(`${awsConfig.apiBaseUrl}/GeneratePresignedUrl?${params}`);
//       const data = await response.json();

//       if (!data.uploadUrl) {
//         throw new Error("No upload URL returned from API.");
//       }

//       // Step 2: Upload the file using the pre-signed URL
//       await fetch(data.uploadUrl, {
//         method: "PUT",
//         headers: {
//           "Content-Type": selectedFile.type,
//           "x-amz-meta-uploaded_by": uploadedBy,
//         },
//         body: selectedFile,
//       });

//       setMessage("✅ Voice uploaded successfully! It will be analyzed shortly.");
//       setSelectedFile(null);
//     } catch (err) {
//       console.error("Upload failed:", err);
//       setError("Upload failed: " + (err.message || "Unknown error"));
//     }
//   };

//   return (
//     <div style={{ maxWidth: 500, margin: "50px auto" }}>
//       <h2>Bird Voice Detection</h2>

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 20 }}>
//           <input
//             type="file"
//             accept="audio/*"
//             onChange={handleFileChange}
//           />
//         </div>
//         <button type="submit" style={{ width: "100%" }}>
//           Submit Voice
//         </button>
//       </form>

//       {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
//       {message && <p style={{ color: "green", marginTop: 10 }}>{message}</p>}
//     </div>
//   );
// }

// import React, { useState } from "react";
// import { useAuth } from "react-oidc-context";
// import awsConfig from "../aws-config";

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
//       const fileName = `audio/${uploadedBy}/${selectedFile.name}`;

//       // Step 1: Get presigned upload URL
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

//       // Step 2: Upload the voice file
//       await fetch(uploadUrl, {
//         method: "PUT",
//         headers: {
//           "Content-Type": selectedFile.type,
//           "x-amz-meta-uploaded_by": uploadedBy,
//         },
//         body: selectedFile,
//       });

//       // Step 3: Save S3 key to check results later
//       setS3Key(s3Key);
//       setResult("✅ File uploaded! Waiting for detection...");

//     } catch (err) {
//       console.error(err);
//       setError("Upload failed: " + (err.message || "Unknown error"));
//     }
//   };

//   return (
//     <div style={{ maxWidth: 500, margin: "50px auto" }}>
//       <h2>Bird Voice Detection</h2>

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 20 }}>
//           <input
//             type="file"
//             accept="audio/*"
//             onChange={handleFileChange}
//           />
//         </div>
//         <button type="submit" style={{ width: "100%" }}>
//           Submit Voice
//         </button>
//       </form>

//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {result && (
//         <div style={{ color: "green", marginTop: 15 }}>
//           <p>{result}</p>
//           {s3Key && (
//             <p style={{ fontSize: 12, color: "#555" }}>
//               S3 Key: <code>{s3Key}</code>
//             </p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// import React, { useState } from "react";
// import { useAuth } from "react-oidc-context";
// import awsConfig from "../aws-config";

// export default function VoiceDetectPage() {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [result, setResult] = useState("");
//   const [tags, setTags] = useState([]);
//   const [error, setError] = useState("");
//   const [s3Key, setS3Key] = useState("");
//   const auth = useAuth();

//   const handleFileChange = (e) => {
//     setSelectedFile(e.target.files[0]);
//     setError("");
//     setResult("");
//     setTags([]);
//     setS3Key("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setResult("");
//     setTags([]);
//     setS3Key("");

//     if (!selectedFile) {
//       setError("Please select a voice file.");
//       return;
//     }

//     try {
//       const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";
//       const fileName = `audio/${uploadedBy}/${selectedFile.name}`;

//       // Step 1: Get presigned upload URL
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

//       // Step 2: Upload to S3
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

//       // Step 3: Delay a bit to allow detection Lambda to process
//       setTimeout(async () => {
//         try {
//           const queryParams = new URLSearchParams({ fileName: s3Key });
//           const tagResp = await fetch(`${awsConfig.apiBaseUrl}/lookup-audio-tags?${queryParams}`);
//           const tagData = await tagResp.json();

//           if (!tagResp.ok) {
//             throw new Error(tagData.error || "Failed to retrieve tags");
//           }

//           setTags(tagData.tags || []);
//           setResult("🎉 Detection complete!");
//         } catch (err) {
//           console.error(err);
//           setError("Detection failed: " + (err.message || "Unknown error"));
//         }
//       }, 3000); // 3s delay

//     } catch (err) {
//       console.error(err);
//       setError("Upload failed: " + (err.message || "Unknown error"));
//     }
//   };

//   return (
//     <div style={{ maxWidth: 500, margin: "50px auto" }}>
//       <h2>Bird Voice Detection</h2>

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 20 }}>
//           <input type="file" accept="audio/*" onChange={handleFileChange} />
//         </div>
//         <button type="submit" style={{ width: "100%" }}>
//           Submit Voice
//         </button>
//       </form>

//       {error && <p style={{ color: "red", marginTop: 15 }}>{error}</p>}

//       {result && (
//         <div style={{ color: "green", marginTop: 15 }}>
//           <p>{result}</p>
//           {s3Key && (
//             <p style={{ fontSize: 12, color: "#555" }}>
//               S3 Key: <code>{s3Key}</code>
//             </p>
//           )}
//           {tags.length > 0 && (
//             <div style={{ marginTop: 10 }}>
//               <strong>Detected birds:</strong>
//               <ul>
//                 {tags.map((tag, i) => (
//                   <li key={i}>{tag}</li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }


// import React, { useState } from "react";
// import { useAuth } from "react-oidc-context";
// import awsConfig from "../aws-config";

// export default function VoiceDetectPage() {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [result, setResult] = useState("");
//   const [error, setError] = useState("");
//   const auth = useAuth();

//   const handleFileChange = (e) => {
//     setSelectedFile(e.target.files[0]);
//     setError("");
//     setResult("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setResult("");

//     if (!selectedFile) {
//       setError("Please select a voice file.");
//       return;
//     }

//     try {
//       const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";
//       const fileName = `audio/${uploadedBy}/${selectedFile.name}`;

//       // Request a presigned URL
//       const params = new URLSearchParams({
//         fileName,
//         contentType: selectedFile.type,
//         uploadedBy,
//       });

//       const resp = await fetch(`${awsConfig.apiBaseUrl}/GeneratePresignedUrl?${params}`);
//       const data = await resp.json();
//       const { uploadUrl } = data;

//       // Upload the audio file
//       await fetch(uploadUrl, {
//         method: "PUT",
//         headers: {
//           "Content-Type": selectedFile.type,
//           "x-amz-meta-uploaded_by": uploadedBy
//         },
//         body: selectedFile,
//       });

//       // (Optional) Call your /predict-audio API here
//       // For now, simulate it:
//       setResult("✅ This is likely an Eastern Whipbird");

//     } catch (err) {
//       console.error(err);
//       setError("Upload failed: " + (err.message || "Unknown error"));
//     }
//   };

//   return (
//     <div style={{ maxWidth: 500, margin: "50px auto" }}>
//       <h2>Bird Voice Detection</h2>

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 20 }}>
//           <input
//             type="file"
//             accept="audio/*"
//             onChange={handleFileChange}
//           />
//         </div>
//         <button type="submit" style={{ width: "100%" }}>
//           Submit Voice
//         </button>
//       </form>

//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {result && <p style={{ color: "green" }}>{result}</p>}
//     </div>
//   );
// }


// import React, { useState } from "react";
// import { useAuth } from "react-oidc-context";
// import awsConfig from "../aws-config";

// export default function VoiceDetectPage() {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const auth = useAuth();

//   const handleFileChange = (e) => {
//     setSelectedFile(e.target.files[0]);
//     setMessage("");
//     setError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     if (!selectedFile) {
//       setError("Please select a voice file.");
//       return;
//     }

//     try {
//       const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";
//       const fileKey = `audio/${uploadedBy}/${selectedFile.name}`;

//       // Step 1: Get a pre-signed URL
//       const params = new URLSearchParams({
//         fileName: fileKey,
//         contentType: selectedFile.type,
//         uploadedBy: uploadedBy,
//       });

//       const response = await fetch(`${awsConfig.apiBaseUrl}/GeneratePresignedUrl?${params}`);
//       const data = await response.json();

//       if (!data.uploadUrl) {
//         throw new Error("No upload URL returned from API.");
//       }

//       // Step 2: Upload the file using the pre-signed URL
//       await fetch(data.uploadUrl, {
//         method: "PUT",
//         headers: {
//           "Content-Type": selectedFile.type,
//           "x-amz-meta-uploaded_by": uploadedBy,
//         },
//         body: selectedFile,
//       });

//       setMessage("✅ Voice uploaded successfully! It will be analyzed shortly.");
//       setSelectedFile(null);
//     } catch (err) {
//       console.error("Upload failed:", err);
//       setError("Upload failed: " + (err.message || "Unknown error"));
//     }
//   };

//   return (
//     <div style={{ maxWidth: 500, margin: "50px auto" }}>
//       <h2>Bird Voice Detection</h2>

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 20 }}>
//           <input
//             type="file"
//             accept="audio/*"
//             onChange={handleFileChange}
//           />
//         </div>
//         <button type="submit" style={{ width: "100%" }}>
//           Submit Voice
//         </button>
//       </form>

//       {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
//       {message && <p style={{ color: "green", marginTop: 10 }}>{message}</p>}
//     </div>
//   );
// }

// import React, { useState } from "react";
// import { useAuth } from "react-oidc-context";
// import awsConfig from "../aws-config";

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
//       const fileName = `audio/${uploadedBy}/${selectedFile.name}`;

//       // Step 1: Get presigned upload URL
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

//       // Step 2: Upload the voice file
//       await fetch(uploadUrl, {
//         method: "PUT",
//         headers: {
//           "Content-Type": selectedFile.type,
//           "x-amz-meta-uploaded_by": uploadedBy,
//         },
//         body: selectedFile,
//       });

//       // Step 3: Save S3 key to check results later
//       setS3Key(s3Key);
//       setResult("✅ File uploaded! Waiting for detection...");

//     } catch (err) {
//       console.error(err);
//       setError("Upload failed: " + (err.message || "Unknown error"));
//     }
//   };

//   return (
//     <div style={{ maxWidth: 500, margin: "50px auto" }}>
//       <h2>Bird Voice Detection</h2>

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 20 }}>
//           <input
//             type="file"
//             accept="audio/*"
//             onChange={handleFileChange}
//           />
//         </div>
//         <button type="submit" style={{ width: "100%" }}>
//           Submit Voice
//         </button>
//       </form>

//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {result && (
//         <div style={{ color: "green", marginTop: 15 }}>
//           <p>{result}</p>
//           {s3Key && (
//             <p style={{ fontSize: 12, color: "#555" }}>
//               S3 Key: <code>{s3Key}</code>
//             </p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// import React, { useState } from "react";
// import { useAuth } from "react-oidc-context";
// import awsConfig from "../aws-config";

// export default function VoiceDetectPage() {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [result, setResult] = useState("");
//   const [tags, setTags] = useState([]);
//   const [error, setError] = useState("");
//   const [s3Key, setS3Key] = useState("");
//   const auth = useAuth();

//   const handleFileChange = (e) => {
//     setSelectedFile(e.target.files[0]);
//     setError("");
//     setResult("");
//     setTags([]);
//     setS3Key("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setResult("");
//     setTags([]);
//     setS3Key("");

//     if (!selectedFile) {
//       setError("Please select a voice file.");
//       return;
//     }

//     try {
//       const uploadedBy = auth.user?.profile?.email || "anonymous@unknown.com";
//       const fileName = `audio/${uploadedBy}/${selectedFile.name}`;

//       // Step 1: Get presigned upload URL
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

//       // Step 2: Upload to S3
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

//       // Step 3: Delay a bit to allow detection Lambda to process
//       setTimeout(async () => {
//         try {
//           const queryParams = new URLSearchParams({ fileName: s3Key });
//           const tagResp = await fetch(`${awsConfig.apiBaseUrl}/lookup-audio-tags?${queryParams}`);
//           const tagData = await tagResp.json();

//           if (!tagResp.ok) {
//             throw new Error(tagData.error || "Failed to retrieve tags");
//           }

//           setTags(tagData.tags || []);
//           setResult("🎉 Detection complete!");
//         } catch (err) {
//           console.error(err);
//           setError("Detection failed: " + (err.message || "Unknown error"));
//         }
//       }, 3000); // 3s delay

//     } catch (err) {
//       console.error(err);
//       setError("Upload failed: " + (err.message || "Unknown error"));
//     }
//   };

//   return (
//     <div style={{ maxWidth: 500, margin: "50px auto" }}>
//       <h2>Bird Voice Detection</h2>

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 20 }}>
//           <input type="file" accept="audio/*" onChange={handleFileChange} />
//         </div>
//         <button type="submit" style={{ width: "100%" }}>
//           Submit Voice
//         </button>
//       </form>

//       {error && <p style={{ color: "red", marginTop: 15 }}>{error}</p>}

//       {result && (
//         <div style={{ color: "green", marginTop: 15 }}>
//           <p>{result}</p>
//           {s3Key && (
//             <p style={{ fontSize: 12, color: "#555" }}>
//               S3 Key: <code>{s3Key}</code>
//             </p>
//           )}
//           {tags.length > 0 && (
//             <div style={{ marginTop: 10 }}>
//               <strong>Detected birds:</strong>
//               <ul>
//                 {tags.map((tag, i) => (
//                   <li key={i}>{tag}</li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }


import React, { useState } from "react";
import { useAuth } from "react-oidc-context";
import awsConfig from "../aws-config";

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
      const fileName = `audio/${selectedFile.name}`; // ✅ no email
      const params = new URLSearchParams({
        fileName,
        contentType: selectedFile.type,
        uploadedBy,
      });

      // Step 1: Get presigned URL
      const resp = await fetch(`${awsConfig.apiBaseUrl}/GeneratePresignedUrl?${params}`);
      const data = await resp.json();
      const { uploadUrl, s3Key } = data;

      if (!uploadUrl || !s3Key) {
        throw new Error("Invalid presigned URL response");
      }

      // Step 2: Upload file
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

      // Step 3: Wait then fetch detection result
      setTimeout(() => {
        checkDetectionResult(s3Key);
      }, 6000); // ⏱️ wait 6 seconds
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
    <div style={{ maxWidth: 500, margin: "50px auto" }}>
      <h2>Bird Voice Detection</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 20 }}>
          <input type="file" accept="audio/*" onChange={handleFileChange} />
        </div>
        <button type="submit" style={{ width: "100%" }}>
          Submit Voice
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {result && (
        <div style={{ color: "green", marginTop: 15 }}>
          <p>{result}</p>
          {s3Key && (
            <p style={{ fontSize: 12, color: "#555" }}>
              S3 Key: <code>{s3Key}</code>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

