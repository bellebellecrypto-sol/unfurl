import { createBrowserRouter, Outlet } from "react-router";
import { AuthGate } from "./components/AuthGate";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { AuthScreen } from "./components/AuthScreen";
import { HomeScreen } from "./components/HomeScreen";
import { MyPlantsScreen } from "./components/MyPlantsScreen";
import { AddPlantFlow } from "./components/AddPlantFlow";
import { PlantDetailScreen } from "./components/PlantDetailScreen";
import { DailyTendFlow } from "./components/DailyTendFlow";
import { JournalScreen } from "./components/JournalScreen";
import { MeScreen } from "./components/MeScreen";
import { StatsScreen } from "./components/StatsScreen";
import { PlantPalsScreen } from "./components/PlantPalsScreen";
import { NeedsAttentionScreen } from "./components/NeedsAttentionScreen";
import { PlantProvider } from "./components/PlantStore";
import { WiltingAlertDemo } from "./components/WiltingAlertDemo";
import { MoodHistoryDemo } from "./components/MoodHistoryDemo";
import { BreathingLoaderDemo } from "./components/BreathingLoaderDemo";
import { SecondaryButtonDemo } from "./components/SecondaryButtonDemo";
import { BadgeGridDemo } from "./components/BadgeGridDemo";
import { ProgressiveUnlockListDemo } from "./components/ProgressiveUnlockListDemo";
import { NoticeCaptureDemo } from "./components/NoticeCaptureDemo";
import { HomeScreenRedesign } from "./components/HomeScreenRedesign";
import { NotFoundScreen } from "./components/NotFoundScreen";

function RootLayout() {
  return (
    <PlantProvider>
      <Outlet />
    </PlantProvider>
  );
}

export function createRouter() {
  return createBrowserRouter([
    {
      path: "/",
      Component: RootLayout,
      children: [
        { index: true, Component: AuthGate },
        { path: "onboarding", Component: OnboardingScreen },
        { path: "auth", Component: AuthScreen },
        { path: "home", Component: HomeScreen },
        { path: "plants", Component: MyPlantsScreen },
        { path: "add-plant", Component: AddPlantFlow },
        { path: "plant/:id", Component: PlantDetailScreen },
        { path: "plant/:id/tend", Component: DailyTendFlow },
        { path: "journal", Component: JournalScreen },
        { path: "greenhouse", Component: JournalScreen },
        { path: "me", Component: MeScreen },
        { path: "stats", Component: StatsScreen },
        { path: "plant-pals", Component: PlantPalsScreen },
        { path: "needs-attention", Component: NeedsAttentionScreen },
        { path: "demo/wilting-alert", Component: WiltingAlertDemo },
        { path: "demo/mood-history", Component: MoodHistoryDemo },
        { path: "demo/breathing-loader", Component: BreathingLoaderDemo },
        { path: "demo/secondary-button", Component: SecondaryButtonDemo },
        { path: "demo/badge-grid", Component: BadgeGridDemo },
        { path: "demo/progressive-unlock", Component: ProgressiveUnlockListDemo },
        { path: "demo/notice-capture", Component: NoticeCaptureDemo },
        { path: "demo/home-redesign", Component: HomeScreenRedesign },
        { path: "*", Component: NotFoundScreen },
      ],
    },
  ]);
}