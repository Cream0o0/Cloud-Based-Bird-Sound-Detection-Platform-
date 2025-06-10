// // client/src/App.js

// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import AuthWrapper from "./components/AuthWrapper";
// import SignIn from "./components/SignIn";
// import SignUp from "./components/SignUp";
// import Home from "./components/Home";
// import UploadPage from "./components/UploadPage";
// import SearchPage from "./components/SearchPage";
// import FullImagePage from "./components/FullImagePage";
// import ModifyTagsPage from "./components/ModifyTagsPage";
// import DeleteFilesPage from "./components/DeleteFilesPage";
// import SubscribePage from "./components/SubscribePage";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Public routes */}
//         <Route path="/signin" element={<SignIn />} />
//         <Route path="/signup" element={<SignUp />} />

//         {/* Protected routes via AuthWrapper */}
//         <Route element={<AuthWrapper />}>
//           <Route path="/" element={<Home />} />
//           <Route path="/upload" element={<UploadPage />} />
//           <Route path="/search" element={<SearchPage />} />
//           <Route path="/fullimage" element={<FullImagePage />} />
//           <Route path="/modify-tags" element={<ModifyTagsPage />} />
//           <Route path="/delete-files" element={<DeleteFilesPage />} />
//           <Route path="/subscribe" element={<SubscribePage />} />
//         </Route>

//         {/* Catch-all */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// client/src/App.js

// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import AuthWrapper from "./components/AuthWrapper";
// import SignIn from "./components/SignIn";
// import SignUp from "./components/SignUp";
// import Home from "./components/Home";
// import UploadPage from "./components/UploadPage";
// import SearchPage from "./components/SearchPage";
// import FullImagePage from "./components/FullImagePage";
// import ModifyTagsPage from "./components/ModifyTagsPage";
// import DeleteFilesPage from "./components/DeleteFilesPage";
// import SubscribePage from "./components/SubscribePage";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Public routes */}
//         <Route path="/signin" element={<SignIn />} />
//         <Route path="/signup" element={<SignUp />} />

//         {/* Protected routes */}
//         <Route element={<AuthWrapper />}>
//           <Route path="/" element={<Home />} />
//           <Route path="/upload" element={<UploadPage />} />
//           <Route path="/search" element={<SearchPage />} />
//           <Route path="/fullimage" element={<FullImagePage />} />
//           <Route path="/modify-tags" element={<ModifyTagsPage />} />
//           <Route path="/delete-files" element={<DeleteFilesPage />} />
//           <Route path="/subscribe" element={<SubscribePage />} />
//         </Route>

//         {/* Fallback */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }


// client/src/App.js

// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import AuthWrapper from "./components/AuthWrapper";


// import SignIn from "./components/SignIn";
// import SignUp from "./components/SignUp";
// import Home from "./components/Home";
// import UploadPage from "./components/UploadPage";
// import SearchPage from "./components/SearchPage";
// import FullImagePage from "./components/FullImagePage";
// import ModifyTagsPage from "./components/ModifyTagsPage";
// import DeleteFilesPage from "./components/DeleteFilesPage";
// import SubscribePage from "./components/SubscribePage";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Public routes */}
//         <Route path="/signin" element={<SignIn />} />
//         <Route path="/signup" element={<SignUp />} />

//         {/* Temporarily render all pages directly without AuthWrapper */}
// -        <Route element={<AuthWrapper />}>
// +        {/* <Route element={<AuthWrapper />}> */}
//           <Route path="/" element={<Home />} />
//           <Route path="/upload" element={<UploadPage />} />
//           <Route path="/search" element={<SearchPage />} />
//           <Route path="/fullimage" element={<FullImagePage />} />
//           <Route path="/modify-tags" element={<ModifyTagsPage />} />
//           <Route path="/delete-files" element={<DeleteFilesPage />} />
//           <Route path="/subscribe" element={<SubscribePage />} />
// -        </Route>
// +        {/* </Route> */}

//         {/* Fallback */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }


// // client/src/App.js

// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import SignIn from "./components/SignIn";
// import SignUp from "./components/SignUp";
// import Home from "./components/Home";
// import UploadPage from "./components/UploadPage";
// import SearchPage from "./components/SearchPage";
// import FullImagePage from "./components/FullImagePage";
// import ModifyTagsPage from "./components/ModifyTagsPage";
// import DeleteFilesPage from "./components/DeleteFilesPage";
// import SubscribePage from "./components/SubscribePage";
// import ProtectedRoute from "./components/ProtectedRoute";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Public routes */}
//         <Route path="/signin" element={<SignIn />} />
//         <Route path="/signup" element={<SignUp />} />

//         {/* Main routes (no AuthWrapper) */}
//         <Route path="/" element={<Home />} />
//         <Route path="/upload" element={<UploadPage />} />
//         <Route path="/search" element={<SearchPage />} />
//         <Route path="/fullimage" element={<FullImagePage />} />
//         <Route path="/modify-tags" element={<ModifyTagsPage />} />
//         <Route path="/delete-files" element={<DeleteFilesPage />} />
//         <Route path="/subscribe" element={<SubscribePage />} />

//         {/* Fallback */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }



// client/src/App.js

// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import SignIn from "./components/SignIn";
// import SignUp from "./components/SignUp";
// import Home from "./components/Home";
// import UploadPage from "./components/UploadPage";
// import SearchPage from "./components/SearchPage";
// import FullImagePage from "./components/FullImagePage";
// import ModifyTagsPage from "./components/ModifyTagsPage";
// import DeleteFilesPage from "./components/DeleteFilesPage";
// import SubscribePage from "./components/SubscribePage";
// import ProtectedRoute from "./components/ProtectedRoute";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Public routes */}
//         <Route path="/signin" element={<SignIn />} />
//         <Route path="/signup" element={<SignUp />} />

//         {/* Protected routes */}
//         <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
//         <Route path="/upload" element={<ProtectedRoute><UploadPage /></ProtectedRoute>} />
//         <Route path="/search" element={<ProtectedRoute><SearchPage /></ProtectedRoute>} />
//         <Route path="/fullimage" element={<ProtectedRoute><FullImagePage /></ProtectedRoute>} />
//         <Route path="/modify-tags" element={<ProtectedRoute><ModifyTagsPage /></ProtectedRoute>} />
//         <Route path="/delete-files" element={<ProtectedRoute><DeleteFilesPage /></ProtectedRoute>} />
//         <Route path="/subscribe" element={<ProtectedRoute><SubscribePage /></ProtectedRoute>} />

//         {/* Fallback */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// App.js
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./components/LandingPage";
import Home from "./components/Home";
import UploadPage from "./components/UploadPage";
import SearchPage from "./components/SearchPage";
// import FullImagePage from "./components/FullImagePage";
import ModifyTagsPage from "./components/ModifyTagsPage";
import DeleteFilesPage from "./components/DeleteFilesPage";
// import SubscribePage from "./components/SubscribePage";
import ProtectedRoute from "./components/ProtectedRoute";
import VoiceDetectPage from "./components/VoiceDetectPage";
import ListAllFilesPage from "./components/ListAllFilesPage";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ✅ Public landing page */}
        <Route path="/" element={<LandingPage />} />

        {/* ✅ Protected routes */}
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/upload" element={<ProtectedRoute><UploadPage /></ProtectedRoute>} />
        <Route path="/search" element={<ProtectedRoute><SearchPage /></ProtectedRoute>} />
        {/* <Route path="/fullimage" element={<ProtectedRoute><FullImagePage /></ProtectedRoute>} /> */}
        <Route path="/modify-tags" element={<ProtectedRoute><ModifyTagsPage /></ProtectedRoute>} />
        <Route path="/delete-files" element={<ProtectedRoute><DeleteFilesPage /></ProtectedRoute>} />
        {/* <Route path="/subscribe" element={<ProtectedRoute><SubscribePage /></ProtectedRoute>} /> */}
        <Route path="/voice-detect" element={<VoiceDetectPage />} />
        <Route path="/list-files" element={<ListAllFilesPage />} />


        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
