import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/LandingPage";
import DashboardPage from "@/pages/DashboardPage";
import TemplateSelectionPage from "@/pages/TemplateSelectionPage";
import PricingPage from "@/pages/PricingPage";
import ClientShowcasePage from "@/pages/ClientShowcasePage";
import ClientSitePage from "@/pages/ClientSitePage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/templates" component={TemplateSelectionPage} />
      <Route path="/pricing" component={PricingPage} />
      <Route path="/clients" component={ClientShowcasePage} />
      <Route path="/client/:subdomain" component={ClientSitePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
