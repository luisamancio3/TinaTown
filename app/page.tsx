import { ClipsSection } from "@/components/ClipsSection";
import { LiveCounters } from "@/components/LiveCounters";
import { LiveStreamWidget } from "@/components/LiveStreamWidget";
import { TownMap } from "@/components/TownMap";
import { NatalBanner } from "@/components/natal/NatalBanner";

export default function Home() {
  return (
    <main className="app-shell">
      <NatalBanner />
      <TownMap />
      <LiveStreamWidget />
      <div id="counters-panel">
        <LiveCounters />
      </div>
      <div id="clips-panel">
        <ClipsSection />
      </div>
    </main>
  );
}
