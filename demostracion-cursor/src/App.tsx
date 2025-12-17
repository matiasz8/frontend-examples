import { useState } from "react";
import SectionContainer from "./layouts/SectionContainer";
import { sections } from "./examples/sections";

function App() {
  const [selectedSectionId, setSelectedSectionId] = useState(sections[0]?.id);
  const selectedSection =
    sections.find((section) => section.id === selectedSectionId) ?? sections[0];

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      <div className="mx-auto max-w-6xl px-4 pt-6">
        {/* Selector de sección: al agregar nuevas secciones al registro aparecerán aquí automáticamente */}
        <nav className="mb-6 flex flex-wrap gap-2">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setSelectedSectionId(section.id)}
              className={`rounded-full border px-3 py-1 text-sm transition ${
                section.id === selectedSectionId
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
              }`}
            >
              {section.name}
            </button>
          ))}
        </nav>
      </div>

      {selectedSection && <SectionContainer section={selectedSection} />}
    </div>
  );
}

export default App;
