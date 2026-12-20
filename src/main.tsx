import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { HowItWorks } from "./pages/HowItWorks";
import { AiAssistant } from "./pages/AiAssistant";
import { Partners } from "./pages/Partners";
import { WeeklyChallenge } from "./pages/WeeklyChallenge";
import { PartnerProgramme } from "./pages/PartnerProgramme";
import { Platforms } from "./pages/Platforms";
import { Learn } from "./pages/Learn";
import { Markets } from "./pages/Markets";
import { About } from "./pages/About";
import { Blog } from "./pages/Blog";
import { LongArticle } from "./pages/LongArticle";
import { ArticleDerivVsForex } from "./pages/ArticleDerivVsForex";
import { ArticleRiskManagement } from "./pages/ArticleRiskManagement";
import { ArticleBeginnersMT5 } from "./pages/ArticleBeginnersMT5";
import { RiskDisclosure } from "./pages/RiskDisclosure";
import { Contact } from "./pages/Contact";
import { Article } from "./pages/Article";
import { Tools } from "./pages/Tools";
import { EccToolsCostAudit } from "./pages/EccToolsCostAudit";
import { Desk } from "./pages/Desk";
import { Lab } from "./pages/Lab";
import { Kit } from "./pages/Kit";
import { Strategies } from "./pages/Strategies";
import { StrategyPage } from "./pages/Strategy";
import { BacktestResults } from "./pages/BacktestResults";
import { Auth } from "./pages/Auth";
import { MembersDashboard } from "./pages/MembersDashboard";
import { RequireAuth } from "./components/RequireAuth";
import { RequireAdmin } from "./components/RequireAdmin";
import { AdminDashboard } from "./pages/AdminDashboard";
import { AuthProvider } from "./components/AuthProvider";
import "./styles.css";
import "./managed-strategy.css";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "how-it-works", element: <HowItWorks /> },
        { path: "ai-assistant", element: <AiAssistant /> },
        { path: "partner-programme", element: <PartnerProgramme /> },
        { path: "partners", element: <Partners /> },
        { path: "weekly-challenge", element: <WeeklyChallenge /> },
        { path: "platforms", element: <Platforms /> },
        { path: "learn", element: <Learn /> },
        { path: "markets", element: <Markets /> },
        { path: "about", element: <About /> },
        { path: "tools", element: <Tools /> },
        { path: "ecc-tools-cost-audit", element: <EccToolsCostAudit /> },
        { path: "desk", element: <Desk /> },
        { path: "lab", element: <Lab /> },
        { path: "kit", element: <Kit /> },
        { path: "strategies", element: <Strategies /> },
        { path: "strategies/backtest-results", element: <BacktestResults /> },
        { path: "strategies/:slug", element: <StrategyPage /> },
        { path: "blog", element: <Blog /> },
        { path: "blog/winning-strategies-deriv-synthetic-indices", element: <LongArticle /> },
        { path: "blog/deriv-vs-traditional-forex-brokers", element: <ArticleDerivVsForex /> },
        { path: "blog/risk-management-crash-boom-indices", element: <ArticleRiskManagement /> },
        { path: "blog/beginners-guide-deriv-mt5", element: <ArticleBeginnersMT5 /> },
        { path: "blog/:slug", element: <Article /> },
        { path: "risk-disclosure", element: <RiskDisclosure /> },
        { path: "contact", element: <Contact /> },
        { path: "auth", element: <Auth /> },
        { 
          element: <RequireAuth />,
          children: [
            { path: "members", element: <MembersDashboard /> },
            { element: <RequireAdmin />, children: [
              { path: "admin", element: <AdminDashboard /> },
              { path: "admin/managed-strategy", element: <AdminDashboard /> }
            ] }
          ]
        }
      ]
    }
  ],
  { basename: "/deriv-affiliate-launchpad-template" }
);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider><RouterProvider router={router} /></AuthProvider>
  </React.StrictMode>
);
