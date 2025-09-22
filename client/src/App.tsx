import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import SignUpPage from "./pages/SignUpPage";
import SignInPage from "./pages/SignInPage";
import HomePage from "./pages/Homepage";
import IssueDetailPage from "./pages/IssueDetailPage";
import IssuesPage from "./pages/IssuesPage";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/issues" element={<IssuesPage />} /> {/* All issues */}
          <Route path="/issues/:issueId" element={<IssueDetailPage />} /> {/* Single issue */}
        </Routes>
      </main>
    </div>
  );
}

export default App;
