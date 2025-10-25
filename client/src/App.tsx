import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/LandingPage";
import DashboardPage from "@/pages/DashboardPage";
import AdminDashboard from "@/pages/AdminDashboard";
import TemplateSelectionPage from "@/pages/TemplateSelectionPage";
import PricingPage from "@/pages/PricingPage";
import ClientShowcasePage from "@/pages/ClientShowcasePage";
import ClientSitePage from "@/pages/ClientSitePage";
import InnerPage from "@/pages/InnerPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/akkedis" component={LandingPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/templates" component={TemplateSelectionPage} />
      <Route path="/pricing" component={PricingPage} />
      <Route path="/clients" component={ClientShowcasePage} />
      <Route path="/santaclara" component={ClientSitePage} />
      <Route path="/sanmateo" component={ClientSitePage} />
      <Route path="/berkeley" component={ClientSitePage} />
      <Route path="/client/:subdomain" component={ClientSitePage} />
      <Route path="/client/:subdomain/programs">
        {() => <InnerPage pageTitle="Programs" />}
      </Route>
      <Route path="/client/:subdomain/esl">
        {() => <InnerPage pageTitle="ESL Classes" />}
      </Route>
      <Route path="/client/:subdomain/diploma">
        {() => <InnerPage pageTitle="High School Diploma" />}
      </Route>
      <Route path="/client/:subdomain/career">
        {() => <InnerPage pageTitle="Career Training" />}
      </Route>
      <Route path="/client/:subdomain/english">
        {() => <InnerPage pageTitle="Learn English" />}
      </Route>
      <Route path="/client/:subdomain/work-skills">
        {() => <InnerPage pageTitle="Gain Work Skills" />}
      </Route>
      <Route path="/client/:subdomain/enrichment">
        {() => <InnerPage pageTitle="Enrich Your Life" />}
      </Route>
      <Route path="/client/:subdomain/about">
        {() => <InnerPage pageTitle="About Us" />}
      </Route>
      <Route path="/client/:subdomain/catalog">
        {() => <InnerPage pageTitle="Class Catalog" />}
      </Route>
      <Route path="/client/:subdomain/student-life">
        {() => <InnerPage pageTitle="Student Life" />}
      </Route>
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
