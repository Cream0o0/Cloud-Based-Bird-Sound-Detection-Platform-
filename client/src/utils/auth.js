// client/src/utils/auth.js

// import { Amplify, Auth } from "aws-amplify";
// import awsConfig from "../aws-config";

// // Configure Amplify with your Cognito data
// Amplify.configure({
//   Auth: {
//     region: awsConfig.region,
//     userPoolId: awsConfig.userPoolId,
//     userPoolWebClientId: awsConfig.userPoolWebClientId,
//     // authenticationFlowType: "USER_PASSWORD_AUTH" // optional
//   },
// });

// // Sign up a new user (username, password, plus any attributes)
// export function signUp(username, password, attributes) {
//   // attributes = { email: "...", given_name: "...", family_name: "..." }
//   return Auth.signUp({ username, password, attributes });
// }

// // Sign in an existing user
// export function signIn(username, password) {
//   return Auth.signIn(username, password);
// }

// // Sign out the current user
// export function signOut() {
//   return Auth.signOut();
// }

// // Get the current user’s JWT (ID token) for Authorization headers
// export function getCurrentUserToken() {
//   return Auth.currentSession().then((session) =>
//     session.getIdToken().getJwtToken()
//   );
// }
