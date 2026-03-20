import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import YearPage from "./pages/YearPage.tsx";
import SubjectPage from "./pages/SubjectPage.tsx";
import GatePage from "./pages/GatePage.tsx";
import UpscPage from "./pages/UpscPage.tsx";
import PrepSubjectPage from "./pages/PrepSubjectPage.tsx";
import BookmarksPage from "./pages/BookmarksPage.tsx";
import Header from "./components/Header.tsx";

const queryClient = new QueryClient();

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-background">
    <Header />
    {children}
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Index /></Layout>} />
          <Route path="/bookmarks" element={<Layout><BookmarksPage /></Layout>} />
          <Route path="/gate" element={<Layout><GatePage /></Layout>} />
          <Route path="/upsc" element={<Layout><UpscPage /></Layout>} />
          <Route path="/gate/:subjectId" element={<Layout><PrepSubjectPage /></Layout>} />
          <Route path="/upsc/:subjectId" element={<Layout><PrepSubjectPage /></Layout>} />
          <Route path="/:yearId" element={<Layout><YearPage /></Layout>} />
          <Route path="/:yearId/:subjectId" element={<Layout><SubjectPage /></Layout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
