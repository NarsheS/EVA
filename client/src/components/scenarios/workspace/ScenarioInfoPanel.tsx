
"use client";

import { useState } from "react";
import type { Scenario } from "../../../types/Scenario.type";

import InfoTabs from "./info/InfoTabs";
import LocationSection from "./info/LocationSection";
import EventSection from "./info/EventSection";
import MemorySection from "./info/MemorySection";

import type { InfoSection, ScenarioInfoUpdate } from "./info/types";

export default function ScenarioInfoPanel({
  scenario,
  onUpdate,
}: {
  scenario: Scenario;
  onUpdate: (updates: ScenarioInfoUpdate) => void;
}) {
  const [activeSection, setActiveSection] =
    useState<InfoSection>("locations");

  return (
    <section className="rounded-2xl border border-white/[0.07] bg-[#17151f] p-5">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-white">
          Scenario Information
        </h2>

        <p className="mt-1 text-sm leading-6 text-zinc-500">
          Optionally organize locations, events, and memories.
          You can add details whenever you need them, or let
          the story develop naturally through conversation.
        </p>
      </div>

      <InfoTabs
        activeSection={activeSection}
        onChange={setActiveSection}
      />

      {activeSection === "locations" && (
        <LocationSection
          scenario={scenario}
          onUpdate={onUpdate}
        />
      )}

      {activeSection === "events" && (
        <EventSection
          scenario={scenario}
          onUpdate={onUpdate}
        />
      )}

      {activeSection === "memories" && (
        <MemorySection
          scenario={scenario}
          onUpdate={onUpdate}
        />
      )}
    </section>
  );
}
