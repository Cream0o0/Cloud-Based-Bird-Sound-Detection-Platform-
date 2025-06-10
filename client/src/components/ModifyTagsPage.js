// client/src/components/ModifyTagsPage.js

// import React from "react";

// export default function ModifyTagsPage() {
//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h2>Modify Tags Page (stub)</h2>
//     </div>
//   );
// }


// client/src/components/ModifyTagsPage.js

// import React, { useState } from "react";
// import { modifyTags } from "../utils/api";

// export default function ModifyTagsPage() {
//   const [urlsText, setUrlsText] = useState("");
//   const [tagsText, setTagsText] = useState("");
//   const [operation, setOperation] = useState("1"); // "1" for add, "0" for remove
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     // Split comma‐separated inputs into arrays, trim whitespace
//     const urlsArray = urlsText
//       .split(",")
//       .map((u) => u.trim())
//       .filter((u) => u !== "");
//     const tagsArray = tagsText
//       .split(",")
//       .map((t) => t.trim())
//       .filter((t) => t !== "");

//     if (!urlsArray.length) {
//       setError("Enter at least one URL (comma‐separated).");
//       return;
//     }
//     if (!tagsArray.length) {
//       setError("Enter at least one tag (comma‐separated).");
//       return;
//     }

//     try {
//       const op = Number(operation); // 1 or 0
//       await modifyTags(urlsArray, op, tagsArray);
//       setMessage(
//         `Successfully ${
//           op === 1 ? "added" : "removed"
//         } ${tagsArray.length} tag(s) for ${urlsArray.length} URL(s)!`
//       );
//       // Clear inputs
//       setUrlsText("");
//       setTagsText("");
//     } catch (err) {
//       setError(err.message || "Failed to modify tags.");
//     }
//   };

//   return (
//     <div style={{ maxWidth: 600, margin: "50px auto" }}>
//       <h2>Modify Tags</h2>

//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {message && <p style={{ color: "green" }}>{message}</p>}

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 15 }}>
//           <label>Image URLs (comma‐separated):</label>
//           <textarea
//             rows={3}
//             value={urlsText}
//             onChange={(e) => setUrlsText(e.target.value)}
//             placeholder="https://... , https://..."
//             style={{ width: "100%", marginTop: 5 }}
//             required
//           />
//         </div>

//         <div style={{ marginBottom: 15 }}>
//           <label>Tags (comma‐separated):</label>
//           <input
//             type="text"
//             value={tagsText}
//             onChange={(e) => setTagsText(e.target.value)}
//             placeholder="tag1, tag2"
//             style={{ width: "100%", marginTop: 5 }}
//             required
//           />
//         </div>

//         <div style={{ marginBottom: 20 }}>
//           <label>Operation:</label>
//           <select
//             value={operation}
//             onChange={(e) => setOperation(e.target.value)}
//             style={{ marginLeft: 10 }}
//           >
//             <option value="1">Add Tags</option>
//             <option value="0">Remove Tags</option>
//           </select>
//         </div>

//         <button type="submit" style={{ width: "100%" }}>
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }



// import React, { useState } from "react";
// import { modifyTags } from "../utils/api";

// export default function ModifyTagsPage() {
//   const [idsText, setIdsText] = useState("");
//   const [tag, setTag] = useState("");
//   const [action, setAction] = useState("add"); // "add" or "remove"
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     const fileIds = idsText
//       .split(",")
//       .map((id) => id.trim())
//       .filter((id) => id !== "");

//     const cleanTag = tag.trim();

//     if (!fileIds.length) {
//       setError("Enter at least one file ID.");
//       return;
//     }
//     if (!cleanTag) {
//       setError("Enter a tag.");
//       return;
//     }

//     try {
//       await modifyTags(fileIds, action, cleanTag);
//       setMessage(`Successfully ${action}ed tag "${cleanTag}" for ${fileIds.length} file(s).`);
//       setIdsText("");
//       setTag("");
//     } catch (err) {
//       setError(err.message || "Failed to modify tags.");
//     }
//   };

//   return (
//     <div style={{ maxWidth: 600, margin: "50px auto", fontFamily: "Segoe UI, sans-serif" }}>
//       <h2>Modify Tags</h2>

//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {message && <p style={{ color: "green" }}>{message}</p>}

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: 15 }}>
//           <label>File IDs (comma‐separated):</label>
//           <textarea
//             rows={3}
//             value={idsText}
//             onChange={(e) => setIdsText(e.target.value)}
//             placeholder="b123..., 4567..., etc."
//             style={{ width: "100%", marginTop: 5 }}
//             required
//           />
//         </div>

//         <div style={{ marginBottom: 15 }}>
//           <label>Tag:</label>
//           <input
//             type="text"
//             value={tag}
//             onChange={(e) => setTag(e.target.value)}
//             placeholder="e.g., Kingfisher"
//             style={{ width: "100%", marginTop: 5 }}
//             required
//           />
//         </div>

//         <div style={{ marginBottom: 20 }}>
//           <label>Action:</label>
//           <select
//             value={action}
//             onChange={(e) => setAction(e.target.value)}
//             style={{ marginLeft: 10 }}
//           >
//             <option value="add">Add Tag</option>
//             <option value="remove">Remove Tag</option>
//           </select>
//         </div>

//         <button type="submit" style={{ width: "100%", padding: 10 }}>
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }


import React, { useState } from "react";
import { modifyTags } from "../utils/api";

export default function ModifyTagsPage() {
  const [idsText, setIdsText] = useState("");
  const [tag, setTag] = useState("");
  const [action, setAction] = useState("add");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const fileIds = idsText
      .split(",")
      .map((id) => id.trim())
      .filter((id) => id !== "");

    const cleanTag = tag.trim();

    if (!fileIds.length) {
      setError("Enter at least one file ID.");
      return;
    }
    if (!cleanTag) {
      setError("Enter a tag.");
      return;
    }

    try {
      await modifyTags(fileIds, action, cleanTag);
      setMessage(`Successfully ${action}ed tag "${cleanTag}" for ${fileIds.length} file(s).`);
      setIdsText("");
      setTag("");
    } catch (err) {
      setError(err.message || "Failed to modify tags.");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "50px auto", fontFamily: "Segoe UI, sans-serif" }}>
      <h2 style={{ fontSize: "1.8rem", marginBottom: 20 }}>Modify Tags</h2>

      {error && <p style={{ color: "red", marginBottom: 10 }}>{error}</p>}
      {message && <p style={{ color: "green", marginBottom: 10 }}>{message}</p>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 20 }}>
          <label>File IDs (comma‐separated):</label>
          <textarea
            rows={3}
            value={idsText}
            onChange={(e) => setIdsText(e.target.value)}
            placeholder="b123..., 4567..., etc."
            style={{
              width: "100%",
              marginTop: 5,
              padding: 10,
              borderRadius: 6,
              border: "1px solid #ccc"
            }}
            required
          />
        </div>

        <div style={{ marginBottom: 20 }}>
          <label>Tag:</label>
          <input
            type="text"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="e.g., Kingfisher"
            style={{
              width: "100%",
              marginTop: 5,
              padding: 10,
              borderRadius: 6,
              border: "1px solid #ccc"
            }}
            required
          />
        </div>

        <div style={{ marginBottom: 25 }}>
          <label>Action:</label>
          <select
            value={action}
            onChange={(e) => setAction(e.target.value)}
            style={{
              marginLeft: 10,
              padding: 8,
              borderRadius: 6,
              border: "1px solid #ccc"
            }}
          >
            <option value="add">Add Tag</option>
            <option value="remove">Remove Tag</option>
          </select>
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
          Submit
        </button>
      </form>
    </div>
  );
}

