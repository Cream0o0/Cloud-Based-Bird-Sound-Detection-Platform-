// // client/src/components/SearchPage.js

// // import React from "react";

// // export default function SearchPage() {
// //   return (
// //     <div style={{ textAlign: "center", marginTop: "40px" }}>
// //       <h2>Search Page (stub)</h2>
// //     </div>
// //   );
// // }

// // client/src/components/SearchPage.js

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { searchByTag } from "../utils/api";

// export default function SearchPage() {
//   const [tag1, setTag1] = useState("");
//   const [count1, setCount1] = useState(5);
//   const [tag2, setTag2] = useState("");
//   const [count2, setCount2] = useState(0);
//   const [results, setResults] = useState([]); // Expect an array of thumbnail URLs
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     setResults([]);

//     try {
//       const data = await searchByTag(tag1, count1, tag2 || null, count2 || null);
//       // If your stub returns an array, assign directly:
//       setResults(data || []);
//     } catch (err) {
//       setError(err.message || "Search failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleThumbnailClick = (thumbnailURL) => {
//     // Navigate to /fullimage, passing the thumbnailURL as a query parameter
//     navigate(`/fullimage?thumbnailURL=${encodeURIComponent(thumbnailURL)}`);
//   };

//   return (
//     <div style={{ maxWidth: 700, margin: "50px auto" }}>
//       <h2>Search Images by Tag</h2>

//       <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
//         <div style={{ marginBottom: 10 }}>
//           <label>Tag 1:</label>
//           <input
//             type="text"
//             value={tag1}
//             onChange={(e) => setTag1(e.target.value)}
//             required
//             style={{ marginLeft: 10 }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count1}
//             onChange={(e) => setCount1(Number(e.target.value))}
//             min={1}
//             style={{ width: 60, marginLeft: 5 }}
//           />
//         </div>

//         <div style={{ marginBottom: 20 }}>
//           <label>Tag 2 (optional):</label>
//           <input
//             type="text"
//             value={tag2}
//             onChange={(e) => setTag2(e.target.value)}
//             style={{ marginLeft: 10 }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count2}
//             onChange={(e) => setCount2(Number(e.target.value))}
//             min={0}
//             style={{ width: 60, marginLeft: 5 }}
//           />
//         </div>

//         <button type="submit">Search</button>
//       </form>

//       {loading && <p>Loading results…</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "15px",
//           marginTop: 20,
//         }}
//       >
//         {results.length === 0 && !loading && <p>No results found.</p>}
//         {results.map((thumbnailURL, idx) => (
//           <div
//             key={idx}
//             onClick={() => handleThumbnailClick(thumbnailURL)}
//             style={{
//               cursor: "pointer",
//               border: "1px solid #ccc",
//               padding: 5,
//             }}
//           >
//             <img
//               src={thumbnailURL}
//               alt={`thumb-${idx}`}
//               style={{ width: 150, height: 150, objectFit: "cover" }}
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { searchByTag } from "../utils/api";
// import { getFullS3Url } from "../utils/api";

// export default function SearchPage() {
//   const [tag1, setTag1] = useState("");
//   const [count1, setCount1] = useState(5);
//   const [tag2, setTag2] = useState("");
//   const [count2, setCount2] = useState(0);
//   const [results, setResults] = useState([]); // This will store thumbnail URLs
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     setResults([]);

//     try {
//       const data = await searchByTag(tag1, count1, tag2 || null, count2 || null);

//       // Parse body (which is a stringified JSON) to get links array
//       const parsedBody = JSON.parse(data.body || "{}");
//       const links = parsedBody.links || [];

//       setResults(links);
//     } catch (err) {
//       console.error("Search error:", err);
//       setError(err.message || JSON.stringify(err) || "Search failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleThumbnailClick = async (thumbnailURL) => {
//     try {
//       const response = await getFullS3Url(thumbnailURL);
//       const fullImageS3Url = response?.s3_url;
//       if (fullImageS3Url) {
//         window.open(fullImageS3Url, "_blank");
//       } else {
//         alert("Full image URL not found.");
//       }
//     } catch (err) {
//       console.error("Failed to fetch full image URL", err);
//       alert("Failed to fetch full image URL.");
//     }
//   };

//   return (
//     <div style={{ maxWidth: 700, margin: "50px auto" }}>
//       <h2>Search Images by Tag</h2>

//       <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
//         <div style={{ marginBottom: 10 }}>
//           <label>Tag 1:</label>
//           <input
//             type="text"
//             value={tag1}
//             onChange={(e) => setTag1(e.target.value)}
//             required
//             style={{ marginLeft: 10 }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count1}
//             onChange={(e) => setCount1(Number(e.target.value))}
//             min={1}
//             style={{ width: 60, marginLeft: 5 }}
//           />
//         </div>

//         <div style={{ marginBottom: 20 }}>
//           <label>Tag 2 (optional):</label>
//           <input
//             type="text"
//             value={tag2}
//             onChange={(e) => setTag2(e.target.value)}
//             style={{ marginLeft: 10 }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count2}
//             onChange={(e) => setCount2(Number(e.target.value))}
//             min={0}
//             style={{ width: 60, marginLeft: 5 }}
//           />
//         </div>

//         <button type="submit">Search</button>
//       </form>

//       {loading && <p>Loading results…</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "15px",
//           marginTop: 20,
//         }}
//       >
//         {results.length === 0 && !loading && <p>No results found.</p>}
//         {results.map((thumbnailURL, idx) => (
//           <div
//             key={idx}
//             onClick={() => handleThumbnailClick(thumbnailURL)}
//             style={{
//               cursor: "pointer",
//               border: "1px solid #ccc",
//               padding: 5,
//             }}
//           >
//             <img
//               src={thumbnailURL}
//               alt={`thumb-${idx}`}
//               style={{ width: 150, height: 150, objectFit: "cover" }}
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// import React, { useState } from "react";
// import { searchByTag, getFullS3Url } from "../utils/api";

// export default function SearchPage() {
//   const [tag1, setTag1] = useState("");
//   const [count1, setCount1] = useState(5);
//   const [tag2, setTag2] = useState("");
//   const [count2, setCount2] = useState(0);
//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     setResults([]);

//     try {
//       const data = await searchByTag(tag1, count1, tag2 || null, count2 || null);
//       const parsedBody = JSON.parse(data.body || "{}");
//       const links = parsedBody.links || [];
//       setResults(links);
//     } catch (err) {
//       console.error("Search error:", err);
//       setError(err.message || "Search failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleThumbnailClick = async (thumbnailURL) => {
//     try {
//       const response = await getFullS3Url(thumbnailURL);
//       const fullImageS3Url = response?.s3_url;
//       if (fullImageS3Url) {
//         window.open(fullImageS3Url, "_blank");
//       } else {
//         alert("Full image URL not found.");
//       }
//     } catch (err) {
//       console.error("Failed to fetch full image URL", err);
//       alert("Failed to fetch full image URL.");
//     }
//   };

//   const cleanUrl = (url) => {
//     if (url.startsWith("s3://birdtag-store-media")) {
//       return url.replace(
//         "s3://birdtag-store-media",
//         "https://birdtag-store-media.s3.amazonaws.com"
//       );
//     }
//     return url;
//   };

//   return (
//     <div style={{ maxWidth: 700, margin: "50px auto" }}>
//       <h2>Search Images by Tag</h2>

//       <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
//         <div style={{ marginBottom: 10 }}>
//           <label>Tag 1:</label>
//           <input
//             type="text"
//             value={tag1}
//             onChange={(e) => setTag1(e.target.value)}
//             required
//             style={{ marginLeft: 10 }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count1}
//             onChange={(e) => setCount1(Number(e.target.value))}
//             min={1}
//             style={{ width: 60, marginLeft: 5 }}
//           />
//         </div>

//         <div style={{ marginBottom: 20 }}>
//           <label>Tag 2 (optional):</label>
//           <input
//             type="text"
//             value={tag2}
//             onChange={(e) => setTag2(e.target.value)}
//             style={{ marginLeft: 10 }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count2}
//             onChange={(e) => setCount2(Number(e.target.value))}
//             min={0}
//             style={{ width: 60, marginLeft: 5 }}
//           />
//         </div>

//         <button type="submit">Search</button>
//       </form>

//       {loading && <p>Loading results…</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "15px",
//           marginTop: 20,
//         }}
//       >
//         {results.length === 0 && !loading && <p>No results found.</p>}
//         {results.map((url, idx) => {
//           const safeUrl = cleanUrl(url);
//           const isVideo = safeUrl.endsWith(".mp4");

//           return (
//             <div
//               key={idx}
//               style={{ border: "1px solid #ccc", padding: 5, width: 150 }}
//             >
//               {isVideo ? (
//                 <div>
//                   <p>Video File</p>
//                   <a href={safeUrl} target="_blank" rel="noopener noreferrer">
//                     {safeUrl.split("/").pop()}
//                   </a>
//                 </div>
//               ) : (
//                 <img
//                   src={safeUrl}
//                   alt={`thumb-${idx}`}
//                   style={{ width: "100%", height: 150, objectFit: "cover", cursor: "pointer" }}
//                   onClick={() => handleThumbnailClick(safeUrl)}
//                 />
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// import React, { useState } from "react";
// import { searchByTag, getFullS3Url } from "../utils/api";

// export default function SearchPage() {
//   const [tag1, setTag1] = useState("");
//   const [count1, setCount1] = useState(5);
//   const [tag2, setTag2] = useState("");
//   const [count2, setCount2] = useState(0);
//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     setResults([]);

//     try {
//       const data = await searchByTag(tag1, count1, tag2 || null, count2 || null);
//       const parsedBody = JSON.parse(data.body || "{}");
//       const links = parsedBody.links || [];
//       setResults(links);
//     } catch (err) {
//       console.error("Search error:", err);
//       setError(err.message || "Search failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleThumbnailClick = async (thumbnailURL) => {
//     try {
//       const response = await getFullS3Url(thumbnailURL);
//       const fullImageS3Url = response?.s3_url;
//       if (fullImageS3Url) {
//         window.open(fullImageS3Url, "_blank");
//       } else {
//         alert("Full image URL not found.");
//       }
//     } catch (err) {
//       console.error("Failed to fetch full image URL", err);
//       alert("Failed to fetch full image URL.");
//     }
//   };

//   const cleanUrl = (url) => {
//     if (url.startsWith("s3://birdtag-store-media")) {
//       return url.replace(
//         "s3://birdtag-store-media",
//         "https://birdtag-store-media.s3.amazonaws.com"
//       );
//     }
//     return url;
//   };

//   return (
//     <div style={{ maxWidth: 900, margin: "50px auto", fontFamily: "Segoe UI, sans-serif" }}>
//       <h2 style={{ marginBottom: 20 }}>Search Images by Tag</h2>

//       <form
//         onSubmit={handleSubmit}
//         style={{
//           backgroundColor: "#f9f9f9",
//           padding: "20px",
//           borderRadius: "10px",
//           boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//           marginBottom: 30,
//         }}
//       >
//         <div style={{ marginBottom: 15 }}>
//           <label>Tag 1:</label>
//           <input
//             type="text"
//             value={tag1}
//             onChange={(e) => setTag1(e.target.value)}
//             required
//             style={{ marginLeft: 10, padding: 5, borderRadius: 5, border: "1px solid #ccc" }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count1}
//             onChange={(e) => setCount1(Number(e.target.value))}
//             min={1}
//             style={{
//               width: 60,
//               marginLeft: 5,
//               padding: 5,
//               borderRadius: 5,
//               border: "1px solid #ccc",
//             }}
//           />
//         </div>

//         <div style={{ marginBottom: 15 }}>
//           <label>Tag 2 (optional):</label>
//           <input
//             type="text"
//             value={tag2}
//             onChange={(e) => setTag2(e.target.value)}
//             style={{ marginLeft: 10, padding: 5, borderRadius: 5, border: "1px solid #ccc" }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count2}
//             onChange={(e) => setCount2(Number(e.target.value))}
//             min={0}
//             style={{
//               width: 60,
//               marginLeft: 5,
//               padding: 5,
//               borderRadius: 5,
//               border: "1px solid #ccc",
//             }}
//           />
//         </div>

//         <button
//           type="submit"
//           style={{
//             backgroundColor: "#2980b9",
//             color: "white",
//             padding: "8px 16px",
//             border: "none",
//             borderRadius: 6,
//             cursor: "pointer",
//           }}
//         >
//           Search
//         </button>
//       </form>

//       {loading && <p>Loading results…</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "20px",
//           justifyContent: "flex-start",
//         }}
//       >
//         {results.length === 0 && !loading && <p>No results found.</p>}
//         {results.map((url, idx) => {
//           const safeUrl = cleanUrl(url);
//           const isVideo = safeUrl.endsWith(".mp4");

//           return (
//             <div
//               key={idx}
//               style={{
//                 border: "1px solid #ccc",
//                 borderRadius: 10,
//                 backgroundColor: "#fff",
//                 boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//                 padding: 10,
//                 width: 160,
//                 height: 180,
//                 textAlign: "center",
//                 display: "flex",
//                 flexDirection: "column",
//                 justifyContent: "center",
//               }}
//             >
//               {isVideo ? (
//                 <>
//                   <div style={{ fontWeight: "bold", marginBottom: 5 }}>🎥 Video</div>
//                   <a href={safeUrl} target="_blank" rel="noopener noreferrer">
//                     {safeUrl.split("/").pop()}
//                   </a>
//                 </>
//               ) : (
//                 <img
//                   src={safeUrl}
//                   alt={`thumb-${idx}`}
//                   style={{
//                     width: "100%",
//                     height: "140px",
//                     objectFit: "cover",
//                     borderRadius: 6,
//                     cursor: "pointer",
//                   }}
//                   onClick={() => handleThumbnailClick(safeUrl)}
//                 />
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// import React, { useState } from "react";
// import { searchByTag, getFullS3Url } from "../utils/api";

// export default function SearchPage() {
//   const [tag1, setTag1] = useState("");
//   const [count1, setCount1] = useState(5);
//   const [tag2, setTag2] = useState("");
//   const [count2, setCount2] = useState(0);
//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     setResults([]);

//     try {
//       const data = await searchByTag(tag1, count1, tag2 || null, count2 || null);
//       const parsedBody = JSON.parse(data.body || "{}");
//       const links = parsedBody.links || [];

//       const formattedResults = links.map((rawUrl) => {
//         const url = cleanUrl(rawUrl);
//         return {
//           type: url.endsWith(".mp4") ? "video" : "image",
//           url,
//         };
//       });

//       setResults(formattedResults);
//     } catch (err) {
//       console.error("Search error:", err);
//       setError(err.message || "Search failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleThumbnailClick = async (thumbnailURL) => {
//     try {
//       const response = await getFullS3Url(thumbnailURL);
//       const fullImageS3Url = response?.s3_url;
//       if (fullImageS3Url) {
//         window.open(fullImageS3Url, "_blank");
//       } else {
//         alert("Full image URL not found.");
//       }
//     } catch (err) {
//       console.error("Failed to fetch full image URL", err);
//       alert("Failed to fetch full image URL.");
//     }
//   };

//   const cleanUrl = (url) => {
//     if (url.startsWith("s3://birdtag-store-media")) {
//       return url.replace(
//         "s3://birdtag-store-media",
//         "https://birdtag-store-media.s3.amazonaws.com"
//       );
//     }
//     return url;
//   };

//   return (
//     <div style={{ maxWidth: 900, margin: "50px auto", fontFamily: "Segoe UI, sans-serif" }}>
//       <h2 style={{ marginBottom: 20 }}>Search Images by Tag</h2>

//       <form
//         onSubmit={handleSubmit}
//         style={{
//           backgroundColor: "#f9f9f9",
//           padding: "20px",
//           borderRadius: "10px",
//           boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//           marginBottom: 30,
//         }}
//       >
//         <div style={{ marginBottom: 15 }}>
//           <label>Tag 1:</label>
//           <input
//             type="text"
//             value={tag1}
//             onChange={(e) => setTag1(e.target.value)}
//             required
//             style={{ marginLeft: 10, padding: 5, borderRadius: 5, border: "1px solid #ccc" }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count1}
//             onChange={(e) => setCount1(Number(e.target.value))}
//             min={1}
//             style={{
//               width: 60,
//               marginLeft: 5,
//               padding: 5,
//               borderRadius: 5,
//               border: "1px solid #ccc",
//             }}
//           />
//         </div>

//         <div style={{ marginBottom: 15 }}>
//           <label>Tag 2 (optional):</label>
//           <input
//             type="text"
//             value={tag2}
//             onChange={(e) => setTag2(e.target.value)}
//             style={{ marginLeft: 10, padding: 5, borderRadius: 5, border: "1px solid #ccc" }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count2}
//             onChange={(e) => setCount2(Number(e.target.value))}
//             min={0}
//             style={{
//               width: 60,
//               marginLeft: 5,
//               padding: 5,
//               borderRadius: 5,
//               border: "1px solid #ccc",
//             }}
//           />
//         </div>

//         <button
//           type="submit"
//           style={{
//             backgroundColor: "#2980b9",
//             color: "white",
//             padding: "8px 16px",
//             border: "none",
//             borderRadius: 6,
//             cursor: "pointer",
//           }}
//         >
//           Search
//         </button>
//       </form>

//       {loading && <p>Loading results…</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "20px",
//           justifyContent: "flex-start",
//         }}
//       >
//         {results.length === 0 && !loading && <p>No results found.</p>}
//         {results.map((item, idx) => (
//           <div
//             key={idx}
//             style={{
//               border: "1px solid #ccc",
//               borderRadius: 10,
//               backgroundColor: "#fff",
//               boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//               padding: 10,
//               width: 160,
//               height: 180,
//               textAlign: "center",
//               display: "flex",
//               flexDirection: "column",
//               justifyContent: "center",
//             }}
//           >
//             {item.type === "video" ? (
//               <>
//                 <div style={{ fontWeight: "bold", marginBottom: 5 }}>Video File</div>
//                 <a href={item.url} target="_blank" rel="noopener noreferrer">
//                   {item.url.split("/").pop()}
//                 </a>
//               </>
//             ) : (
//               <img
//                 src={item.url}
//                 alt={`thumb-${idx}`}
//                 style={{
//                   width: "100%",
//                   height: "140px",
//                   objectFit: "cover",
//                   borderRadius: 6,
//                   cursor: "pointer",
//                 }}
//                 onClick={() => handleThumbnailClick(item.url)}
//               />
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// import React, { useState } from "react";
// import { searchByTag, getFullS3Url } from "../utils/api";

// export default function SearchPage() {
//   const [tag1, setTag1] = useState("");
//   const [count1, setCount1] = useState(5);
//   const [tag2, setTag2] = useState("");
//   const [count2, setCount2] = useState(0);
//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
//     setResults([]);

//     try {
//       const data = await searchByTag(tag1, count1, tag2 || null, count2 || null);
//       const links = data.links || [];

//       setResults(links);
//     } catch (err) {
//       console.error("Search error:", err);
//       setError(err.message || "Search failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleThumbnailClick = async (thumbnailURL) => {
//     try {
//       const response = await getFullS3Url(thumbnailURL);
//       const fullImageS3Url = response?.s3_url;
//       if (fullImageS3Url) {
//         window.open(fullImageS3Url, "_blank");
//       } else {
//         alert("Full image URL not found.");
//       }
//     } catch (err) {
//       console.error("Failed to fetch full image URL", err);
//       alert("Failed to fetch full image URL.");
//     }
//   };

//   const cleanUrl = (url) => {
//     if (url.startsWith("s3://birdtag-store-media")) {
//       return url.replace("s3://birdtag-store-media", "https://birdtag-store-media.s3.amazonaws.com");
//     }
//     return url;
//   };

//   return (
//     <div style={{ maxWidth: 900, margin: "50px auto", fontFamily: "Segoe UI, sans-serif" }}>
//       <h2 style={{ marginBottom: 20, fontSize: "2rem" }}>Search Images and Videos</h2>
  
//       <form
//         onSubmit={handleSubmit}
//         style={{
//           backgroundColor: "#f9f9f9",
//           padding: "25px",
//           borderRadius: "12px",
//           boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//           marginBottom: 30,
//         }}
//       >
//         <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
//           <label>Tag 1:</label>
//           <input
//             type="text"
//             value={tag1}
//             onChange={(e) => setTag1(e.target.value)}
//             required
//             style={{
//               flex: 1,
//               padding: "8px",
//               borderRadius: 6,
//               border: "1px solid #ccc"
//             }}
//           />
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count1}
//             onChange={(e) => setCount1(Number(e.target.value))}
//             min={1}
//             style={{
//               width: 60,
//               padding: "8px",
//               borderRadius: 6,
//               border: "1px solid #ccc"
//             }}
//           />
//         </div>
  
//         <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
//           <label>Tag 2:</label>
//           <input
//             type="text"
//             value={tag2}
//             onChange={(e) => setTag2(e.target.value)}
//             placeholder="Optional"
//             style={{
//               flex: 1,
//               padding: "8px",
//               borderRadius: 6,
//               border: "1px solid #ccc"
//             }}
//           />
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count2}
//             onChange={(e) => setCount2(Number(e.target.value))}
//             min={0}
//             style={{
//               width: 60,
//               padding: "8px",
//               borderRadius: 6,
//               border: "1px solid #ccc"
//             }}
//           />
//           <span style={{ fontStyle: "italic", fontSize: "0.9em", color: "#666" }}>
//             (optional)
//           </span>
//         </div>
  
//         <button
//           type="submit"
//           style={{
//             backgroundColor: "#2980b9",
//             color: "white",
//             padding: "10px 20px",
//             border: "none",
//             borderRadius: 8,
//             cursor: "pointer",
//             fontWeight: "bold"
//           }}
//         >
//           Search
//         </button>
//       </form>
  
//       {loading && <p>Loading results…</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}
  
//       {!loading && results.length === 0 && (
//         <p style={{ fontWeight: "bold", color: "#555" }}>No results found.</p>
//       )}
  
//       {results.length > 0 && (
//         <div
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             gap: "20px",
//             justifyContent: "flex-start",
//           }}
//         >
//           {results.map((url, idx) => {
//             const safeUrl = cleanUrl(url);
//             const isVideo = safeUrl.endsWith(".mp4");
  
//             return (
//               <div
//                 key={idx}
//                 style={{
//                   border: "1px solid #ccc",
//                   borderRadius: 10,
//                   backgroundColor: "#fff",
//                   boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//                   padding: 10,
//                   width: 160,
//                   height: 180,
//                   textAlign: "center",
//                   display: "flex",
//                   flexDirection: "column",
//                   justifyContent: "center",
//                 }}
//               >
//                 {isVideo ? (
//                   <>
//                     <div style={{ fontWeight: "bold", marginBottom: 5 }}>🎥 Video</div>
//                     <a href={safeUrl} target="_blank" rel="noopener noreferrer">
//                       {safeUrl.split("/").pop()}
//                     </a>
//                   </>
//                 ) : (
//                   <img
//                     src={safeUrl}
//                     alt={`thumb-${idx}`}
//                     onError={(e) => {
//                       e.target.onerror = null;
//                       e.target.src = "https://placehold.co/150x150?text=Image+Error";
//                     }}
//                     style={{
//                       width: "100%",
//                       height: "140px",
//                       objectFit: "cover",
//                       borderRadius: 6,
//                       cursor: "pointer",
//                     }}
//                     onClick={() => handleThumbnailClick(safeUrl)}
//                   />
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
  

  

//   return (
//     <div style={{ maxWidth: 900, margin: "50px auto", fontFamily: "Segoe UI, sans-serif" }}>
//       <h2 style={{ marginBottom: 20 }}>Search Images by Tag</h2>

//       <form
//         onSubmit={handleSubmit}
//         style={{
//           backgroundColor: "#f9f9f9",
//           padding: "20px",
//           borderRadius: "10px",
//           boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//           marginBottom: 30,
//         }}
//       >
//         <div style={{ marginBottom: 15 }}>
//           <label>Tag 1:</label>
//           <input
//             type="text"
//             value={tag1}
//             onChange={(e) => setTag1(e.target.value)}
//             required
//             style={{ marginLeft: 10, padding: 5, borderRadius: 5, border: "1px solid #ccc" }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count1}
//             onChange={(e) => setCount1(Number(e.target.value))}
//             min={1}
//             style={{ width: 60, marginLeft: 5, padding: 5, borderRadius: 5, border: "1px solid #ccc" }}
//           />
//         </div>

//         <div style={{ marginBottom: 15 }}>
//           <label>Tag 2 (optional):</label>
//           <input
//             type="text"
//             value={tag2}
//             onChange={(e) => setTag2(e.target.value)}
//             style={{ marginLeft: 10, padding: 5, borderRadius: 5, border: "1px solid #ccc" }}
//           />
//           &nbsp;&nbsp;
//           <label>Count:</label>
//           <input
//             type="number"
//             value={count2}
//             onChange={(e) => setCount2(Number(e.target.value))}
//             min={0}
//             style={{ width: 60, marginLeft: 5, padding: 5, borderRadius: 5, border: "1px solid #ccc" }}
//           />
//         </div>

//         <button
//           type="submit"
//           style={{
//             backgroundColor: "#2980b9",
//             color: "white",
//             padding: "8px 16px",
//             border: "none",
//             borderRadius: 6,
//             cursor: "pointer",
//           }}
//         >
//           Search
//         </button>
//       </form>

//       {loading && <p>Loading results…</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}

//       {!loading && results.length === 0 && (
//         <p style={{ fontWeight: "bold", color: "#555" }}>No results found.</p>
//       )}

//       {results.length > 0 && (
//         <div
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             gap: "20px",
//             justifyContent: "flex-start",
//           }}
//         >
//           {results.map((url, idx) => {
//             const safeUrl = cleanUrl(url);
//             const isVideo = safeUrl.endsWith(".mp4");

//             return (
//               <div
//                 key={idx}
//                 style={{
//                   border: "1px solid #ccc",
//                   borderRadius: 10,
//                   backgroundColor: "#fff",
//                   boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//                   padding: 10,
//                   width: 160,
//                   height: 180,
//                   textAlign: "center",
//                   display: "flex",
//                   flexDirection: "column",
//                   justifyContent: "center",
//                 }}
//               >
//                 {isVideo ? (
//                   <>
//                     <div style={{ fontWeight: "bold", marginBottom: 5 }}>🎥 Video</div>
//                     <a href={safeUrl} target="_blank" rel="noopener noreferrer">
//                       {safeUrl.split("/").pop()}
//                     </a>
//                   </>
//                 ) : (
//                   <img
//                     src={safeUrl}
//                     alt={`thumb-${idx}`}
//                     onError={(e) => {
//                       e.target.onerror = null;
//                       //e.target.src = "https://via.placeholder.com/150?text=Image+Error";
//                       e.target.src = "https://placehold.co/150x150?text=Image+Error";

//                     }}
//                     style={{
//                       width: "100%",
//                       height: "140px",
//                       objectFit: "cover",
//                       borderRadius: 6,
//                       cursor: "pointer",
//                     }}
//                     onClick={() => handleThumbnailClick(safeUrl)}
//                   />
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }



import React, { useState } from "react";
import { searchByTag, getFullS3Url } from "../utils/api";

export default function SearchPage() {
  const [tag1, setTag1] = useState("");
  const [count1, setCount1] = useState(0);
  const [tag2, setTag2] = useState("");
  const [count2, setCount2] = useState(0);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setResults([]);

    try {
      const data = await searchByTag(tag1, count1, tag2 || null, count2 || null);
      const links = data.links || [];
      setResults(links);
    } catch (err) {
      console.error("Search error:", err);
      setError(err.message || "Search failed");
    } finally {
      setLoading(false);
    }
  };

  const handleThumbnailClick = async (thumbnailURL) => {
    try {
      const response = await getFullS3Url(thumbnailURL);
      const fullImageS3Url = response?.s3_url;
      if (fullImageS3Url) {
        window.open(fullImageS3Url, "_blank");
      } else {
        alert("Full image URL not found.");
      }
    } catch (err) {
      console.error("Failed to fetch full image URL", err);
      alert("Failed to fetch full image URL.");
    }
  };

  const cleanUrl = (url) => {
    if (url.startsWith("s3://birdtag-store-media")) {
      return url.replace("s3://birdtag-store-media", "https://birdtag-store-media.s3.amazonaws.com");
    }
    return url;
  };

  return (
    <div style={{ maxWidth: 900, margin: "50px auto", fontFamily: "Segoe UI, sans-serif" }}>
      <h2 style={{ marginBottom: 20, fontSize: "2rem" }}>Search Images and Videos</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#f9f9f9",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          marginBottom: 30,
        }}
      >
        {/* Tag 1 */}
        <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
          <label style={{ minWidth: 60 }}>Tag 1:</label>
          <input
            type="text"
            value={tag1}
            onChange={(e) => setTag1(e.target.value)}
            required
            style={{
              flex: 1,
              padding: "8px",
              borderRadius: 6,
              border: "1px solid #ccc"
            }}
          />
          <label>Count:</label>
          <input
            type="number"
            value={count1}
            onChange={(e) => setCount1(Number(e.target.value))}
            min={1}
            style={{
              width: 60,
              padding: "8px",
              borderRadius: 6,
              border: "1px solid #ccc"
            }}
          />
        </div>

        {/* Tag 2 */}
        <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
          <label style={{ minWidth: 60 }}>Tag 2:</label>
          <input
            type="text"
            value={tag2}
            onChange={(e) => setTag2(e.target.value)}
            placeholder="Optional"
            style={{
              flex: 1,
              padding: "8px",
              borderRadius: 6,
              border: "1px solid #ccc"
            }}
          />
          <label>Count:</label>
          <input
            type="number"
            value={count2}
            onChange={(e) => setCount2(Number(e.target.value))}
            min={0}
            style={{
              width: 60,
              padding: "8px",
              borderRadius: 6,
              border: "1px solid #ccc"
            }}
          />
          {/* <span style={{ fontStyle: "italic", fontSize: "0.9em", color: "#666" }}>
            (optional)
          </span> */}
        </div>

        <button
          type="submit"
          style={{
            backgroundColor: "#2980b9",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Search
        </button>
      </form>

      {loading && <p>Loading results…</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && results.length === 0 && (
        <p style={{ fontWeight: "bold", color: "#555" }}>No results found.</p>
      )}

      {results.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "flex-start",
          }}
        >
          {results.map((url, idx) => {
            const safeUrl = cleanUrl(url);
            const isVideo = safeUrl.endsWith(".mp4");

            return (
              <div
                key={idx}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: 10,
                  backgroundColor: "#fff",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                  padding: 10,
                  width: 160,
                  height: 180,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                {isVideo ? (
                  <>
                    <div style={{ fontWeight: "bold", marginBottom: 5 }}>🎥 Video</div>
                    <a href={safeUrl} target="_blank" rel="noopener noreferrer">
                      {safeUrl.split("/").pop()}
                    </a>
                  </>
                ) : (
                  <img
                    src={safeUrl}
                    alt={`thumb-${idx}`}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://placehold.co/150x150?text=Image+Error";
                    }}
                    style={{
                      width: "100%",
                      height: "140px",
                      objectFit: "cover",
                      borderRadius: 6,
                      cursor: "pointer",
                    }}
                    onClick={() => handleThumbnailClick(safeUrl)}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
