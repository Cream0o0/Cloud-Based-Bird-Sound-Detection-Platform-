// // client/src/utils/api.js

// import awsConfig from "../aws-config";
// //import { getCurrentUserToken } from "./auth";

// // Generic function to call any API Gateway endpoint (protected by Cognito)
// async function callApi(path, method = "GET", body = null) {
//   // 1. Get the Cognito ID token
//   //const token = await getCurrentUserToken();

//   // 2. Build headers
//   const headers = {
//     //Authorization: token,
//     "Content-Type": "application/json",
//   };

//   // 3. Build options
//   const options = { method, headers };
//   if (body) {
//     options.body = JSON.stringify(body);
//   }

//   // 4. Call the API
//   const response = await fetch(`${awsConfig.apiBaseUrl}${path}`, options);

//   // 5. If not OK, throw an error
//   if (!response.ok) {
//     throw new Error(`API error: ${response.status} ${response.statusText}`);
//   }

//   // 6. Otherwise, parse and return JSON
//   return await response.json();
// }

// // Exported functions for each endpoint; adjust paths when your back end is live:

// // Search by tags: GET /search?tag1=crow&count1=3[&tag2=...]
// export function searchByTag(tag1, count1, tag2 = null, count2 = null) {
//   let query = `/search?tag1=${tag1}&count1=${count1}`;
//   if (tag2) {
//     query += `&tag2=${tag2}&count2=${count2}`;
//   }
//   return callApi(query, "GET");
// }

// // Lookup full-size image given a thumbnail URL: GET /lookupFull?thumbnailURL=encodedURL
// export function lookupFull(thumbnailURL) {
//   return callApi(
//     `/lookupFull?thumbnailURL=${encodeURIComponent(thumbnailURL)}`,
//     "GET"
//   );
// }

// // Bulk modify tags: POST /modifyTags  with { url: [...], operation: 1|0, tags: [...] }
// export function modifyTags(urlsArray, operation, tagsArray) {
//   return callApi("/modifyTags", "POST", {
//     url: urlsArray,
//     operation: operation,
//     tags: tagsArray,
//   });
// }

// // Delete files: POST /deleteFiles  with [ "url1", "url2", ... ]
// export function deleteFiles(fileIds) {
//   return callApi("/delete", "POST", {
//     file_ids: fileIds,
//   });
// }


// // Subscribe to a species tag: POST /subscribe  with { species: "eagle" }
// export function subscribeTag(speciesName) {
//   return callApi("/subscribe", "POST", { species: speciesName });
// }

// export async function uploadBase64(base64String, fileName, fileType, uploadedBy = "test_user@gmail.com") {
//   const response = await fetch(`${awsConfig.apiBaseUrl}/upload`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       file_data: base64String,
//       file_name: fileName,
//       file_type: fileType,
//       uploaded_by: uploadedBy
//     }),
//   });

//   if (!response.ok) {
//     throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
//   }

//   return await response.json();
// }

import awsConfig from "../aws-config";
// import { getCurrentUserToken } from "./auth";

// Generic function to call any API Gateway endpoint
async function callApi(path, method = "GET", body = null) {
  // const token = await getCurrentUserToken();

  const headers = {
    // Authorization: token,
    "Content-Type": "application/json",
  };

  const options = { method, headers };
  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${awsConfig.apiBaseUrl}${path}`, options);

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  return await response.json();
}

// Search by tags: POST /search with { "Crow": 2, "Pigeon": 1 }
export function searchByTag(tag1, count1, tag2 = null, count2 = null) {
  const body = {};
  body[tag1] = count1;
  if (tag2) {
    body[tag2] = count2;
  }
  return callApi("/search/tags", "POST", body);
}

// Lookup full-size image given a thumbnail URL: GET /lookupFull?thumbnailURL=...
export function lookupFull(thumbnailURL) {
  return callApi(
    `/lookupFull?thumbnailURL=${encodeURIComponent(thumbnailURL)}`,
    "GET"
  );
}

// Bulk modify tags: POST /modifyTags with { url: [...], operation: 0|1, tags: [...] }
// export function modifyTags(urlsArray, operation, tagsArray) {
//   return callApi("/modifyTags", "POST", {
//     url: urlsArray,
//     operation: operation,
//     tags: tagsArray,
//   });
// }
export function modifyTags(fileIdsArray, action, tag) {
  return callApi("/bulk/tag", "POST", {
    action: action,        // "add" or "remove"
    tag: tag,              // string
    file_ids: fileIdsArray // array of IDs
  });
}
// Delete files: POST /delete with { file_ids: [...] }
export function deleteFiles(fileIds) {
  return callApi("/delete", "POST", {
    file_ids: fileIds,
  });
}

// Subscribe to a species tag: POST /subscribe with { species: "eagle" }
export function subscribeTag(speciesName) {
  return callApi("/subscribe", "POST", { species: speciesName });
}

// Upload an image as base64 with metadata
export async function uploadBase64(base64String, fileName, fileType, uploadedBy = "test_user@gmail.com") {
  const response = await fetch(`${awsConfig.apiBaseUrl}/upload`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      file_data: base64String,
      file_name: fileName,
      file_type: fileType,
      uploaded_by: uploadedBy,
    }),
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
  }

  return await response.json();
}

export async function getFullS3Url(thumbnailUrl) {
  return callApi("/search/thumbnail", "POST", {
    url: thumbnailUrl
  });
}
