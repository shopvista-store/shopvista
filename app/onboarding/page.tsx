import { OnboardingFlow } from "./onboarding-flow";

export const metadata = {
  title: "Create your store · ohp",
  robots: { index: false, follow: false },
};

export default function OnboardingPage() {
  return <OnboardingFlow />;
}
