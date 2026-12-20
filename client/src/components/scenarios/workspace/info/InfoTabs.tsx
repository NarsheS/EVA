
import type { InfoSection } from "./types";

const sections: InfoSection[] = [
  "locations",
  "events",
  "memories",
];

function InfoTabs({
  activeSection,
  onChange,
}: {
  activeSection: InfoSection;
  onChange: (section: InfoSection) => void;
}) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {sections.map((section) => (
        <button
          key={section}
          type="button"
          onClick={() => onChange(section)}
          className={`rounded-xl px-4 py-2 text-sm capitalize transition cursor-pointer ${
            activeSection === section
              ? "bg-purple-600 text-white"
              : "bg-white/[0.04] text-zinc-400 hover:bg-white/[0.08]"
          }`}
        >
          {section}
        </button>
      ))}
    </div>
  );
}

export default InfoTabs;
