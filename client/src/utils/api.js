// client/src/utils/api.js

import awsConfig from "../aws-config";
import { getCurrentUserToken } from "./auth";

// Generic function to call any API Gateway endpoint (protected by Cognito)
async function callApi(path, method = "GET", body = null) {
  // 1. Get the Cognito ID token
  const token = await getCurrentUserToken();

  // 2. Build headers
  const headers = {
    Authorization: token,
    "Content-Type": "application/json",
  };

  // 3. Build options
  const options = { method, headers };
  if (body) {
    options.body = JSON.stringify(body);
  }

  // 4. Call the API
  const response = await fetch(`${awsConfig.apiBaseUrl}${path}`, options);

  // 5. If not OK, throw an error
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  // 6. Otherwise, parse and return JSON
  return await response.json();
}

// Exported functions for each endpoint; adjust paths when your back end is live:

// Search by tags: GET /search?tag1=crow&count1=3[&tag2=...]
export function searchByTag(tag1, count1, tag2 = null, count2 = null) {
  let query = `/search?tag1=${tag1}&count1=${count1}`;
  if (tag2) {
    query += `&tag2=${tag2}&count2=${count2}`;
  }
  return callApi(query, "GET");
}

// Lookup full-size image given a thumbnail URL: GET /lookupFull?thumbnailURL=encodedURL
export function lookupFull(thumbnailURL) {
  return callApi(
    `/lookupFull?thumbnailURL=${encodeURIComponent(thumbnailURL)}`,
    "GET"
  );
}

// Bulk modify tags: POST /modifyTags  with { url: [...], operation: 1|0, tags: [...] }
export function modifyTags(urlsArray, operation, tagsArray) {
  return callApi("/modifyTags", "POST", {
    url: urlsArray,
    operation: operation,
    tags: tagsArray,
  });
}

// Delete files: POST /deleteFiles  with [ "url1", "url2", ... ]
export function deleteFiles(urlsArray) {
  return callApi("/deleteFiles", "POST", urlsArray);
}

// Subscribe to a species tag: POST /subscribe  with { species: "eagle" }
export function subscribeTag(speciesName) {
  return callApi("/subscribe", "POST", { species: speciesName });
}
