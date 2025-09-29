"use client";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ToastProvider } from "./contexts/ToastContext";

// Layouts
import DashboardLayout from "./layouts/DashboardLayout";

// Pages
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import TeamsPage from "./pages/TeamsPage";
import NewTeamPage from "./pages/NewTeamPage";
import EditTeamPage from "./pages/EditTeamPage";
import TournamentsPage from "./pages/TournamentsPage";
import NewTournamentPage from "./pages/NewTournamentPage";
import EditTournamentPage from "./pages/EditTournamentPage";
import PlayersPage from "./pages/PlayersPage";
import NewPlayerPage from "./pages/NewPlayerPage";
// import EditPlayerPage from "./pages/EditPlayerPage";
// import PlayerStatsPage from "./pages/PlayerStatsPage";
// import FixturesPage from "./pages/FixturesPage";
// import NewFixturePage from "./pages/NewFixturePage";
// import EditFixturePage from "./pages/EditFixturePage";
import ScorecardsPage from "./pages/ScorecardsPage";
import EditScorecardPage from "./pages/EditScorecardPage";
// import VerificationPage from "./pages/VerificationPage";
import TransfersPage from "./pages/TransfersPage";
// import PointsPage from "./pages/PointsPage";
// import PostsPage from "./pages/PostsPage";
// import NewPostPage from "./pages/NewPostPage";
import EditPostPage from "./pages/EditPostPage";
import SponsorsPage from "./pages/SponsorsPage";
import NewSponsorPage from "./pages/NewSponsorPage";
import EditSponsorPage from "./pages/EditSponsorPage";
import VotingPage from "./pages/VotingPage";
import NewVotingPage from "./pages/NewVotingPage";
import EditVotingPage from "./pages/EditVotingPage";
import SettingsPage from "./pages/SettingsPage";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <ThemeProvider defaultTheme="light">
        <ToastProvider>
          <AuthProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<LoginPage />} />

              {/* Protected Routes */}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Navigate to="/dashboard" replace />
                  </ProtectedRoute>
                }
              />

              {/* Dashboard Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <DashboardPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />

              {/* Teams Routes */}
              <Route
                path="/dashboard/teams"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <TeamsPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/teams/new"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <NewTeamPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/teams/:id"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <EditTeamPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />

              {/* Tournaments Routes */}
              <Route
                path="/dashboard/tournaments"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <TournamentsPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/tournaments/new"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <NewTournamentPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/tournaments/:id"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <EditTournamentPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />

              {/* Players Routes */}
              {/* <Route
                path="/dashboard/players"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <PlayersPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              /> */}
              {/* <Route
                path="/dashboard/players/new"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <NewPlayerPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              /> */}
              {/* <Route
                path="/dashboard/players/:id"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <EditPlayerPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              /> */}
              {/* <Route
                path="/dashboard/players/:id/stats"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <PlayerStatsPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              /> */}

              {/* Fixtures Routes */}
              {/* <Route
                path="/dashboard/fixtures"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <FixturesPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/fixtures/new"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <NewFixturePage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/fixtures/:id"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <EditFixturePage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              /> */}

              {/* Scorecards Routes */}
              <Route
                path="/dashboard/scorecards"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <ScorecardsPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/scorecards/:id"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <EditScorecardPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />

              {/* Verification Route */}
              {/* <Route
                path="/dashboard/verification"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <VerificationPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              /> */}

              {/* Transfers Route */}
              <Route
                path="/dashboard/transfers"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <TransfersPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />

              {/* Points Route */}
              {/* <Route
                path="/dashboard/points"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <PointsPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              /> */}

              {/* Posts Routes */}
              {/* <Route
                path="/dashboard/posts"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <PostsPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              /> */}
              {/* <Route
                path="/dashboard/posts/new"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <NewPostPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              /> */}
              <Route
                path="/dashboard/posts/:id"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <EditPostPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />

              {/* Sponsors Routes */}
              <Route
                path="/dashboard/sponsors"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <SponsorsPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/sponsors/new"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <NewSponsorPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/sponsors/:id"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <EditSponsorPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />

              {/* Voting Routes */}
              <Route
                path="/dashboard/voting"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <VotingPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/voting/new"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <NewVotingPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/voting/:id"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <EditVotingPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />

              {/* Settings Route */}
              <Route
                path="/dashboard/settings"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <SettingsPage />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />

              {/* Catch-all route */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
