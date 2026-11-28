import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import { ToastProvider } from "@/components/cc/toast";
import { PlayerProvider } from "@/components/cc/player";
import { CypherBotDrawer } from "@/components/ui/cypher-bot-drawer";
import { LandingPage } from "@/pages/LandingPage";
import { AuthPage } from "@/pages/AuthPage";
import { AboutUsPage } from "@/pages/AboutUsPage";
import { HomePage } from "@/pages/HomePage";
import { CypherRoomsPage } from "@/pages/CypherRoomsPage";
import { RoomPage } from "@/pages/RoomPage";
import { DiscoverPage } from "@/pages/DiscoverPage";
import { OpenMicsPage } from "@/pages/OpenMicsPage";
import { CommunitiesPage } from "@/pages/CommunitiesPage";
import { BeatMarketPage } from "@/pages/BeatMarketPage";
import { CypherBotPage } from "@/pages/CypherBotPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { CollabPage } from "@/pages/CollabPage";
import { LearnPage } from "@/pages/LearnPage";
import { GuidePage } from "@/pages/GuidePage";
import { WelcomePage } from "@/pages/WelcomePage";
import { AuthProvider } from "@/auth/AuthProvider";
import { Capacitor } from "@capacitor/core";

// In the native app there is no marketing page: open straight into the product.
const isNative = Capacitor.isNativePlatform();

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
        <PlayerProvider>
          <Routes>
            <Route path="/" element={isNative ? <Navigate to="/sign-in" replace /> : <LandingPage />} />
            <Route path="/sign-in" element={<AuthPage />} />
            <Route path="/welcome" element={<WelcomePage />} />
            <Route path="/about" element={<AboutUsPage />} />

            <Route element={<AppShell />}>
              <Route path="/home" element={<HomePage />} />
              <Route path="/dashboard" element={<Navigate to="/home" replace />} />
              <Route path="/cypher-rooms" element={<CypherRoomsPage />} />
              <Route path="/cypher-rooms/:id" element={<RoomPage />} />
              <Route path="/cypherrooms" element={<Navigate to="/cypher-rooms" replace />} />
              <Route path="/discover" element={<DiscoverPage />} />
              <Route path="/open-mics" element={<OpenMicsPage />} />
              <Route path="/communities" element={<CommunitiesPage />} />
              <Route path="/beat-market" element={<BeatMarketPage />} />
              <Route path="/collab" element={<CollabPage />} />
              <Route path="/learn" element={<LearnPage />} />
              <Route path="/learn/:slug" element={<GuidePage />} />
              <Route path="/cypherbot" element={<CypherBotPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <CypherBotDrawer />
        </PlayerProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
