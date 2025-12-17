import ExampleCard from "../components/ExampleCard";
import type { ExampleSection } from "../examples/model";

interface SectionContainerProps {
  section: ExampleSection;
}

const SectionContainer: React.FC<SectionContainerProps> = ({ section }) => {
  return (
    <div className="mx-auto max-w-6xl p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold text-indigo-700">
          {section.name}
        </h1>
        {section.description && (
          <p className="mt-2 text-slate-600 text-sm">{section.description}</p>
        )}
      </header>

      {section.examples.map((example) => (
        <section key={example.id} className="space-y-4">
          {example.description && (
            <p className="text-slate-700 text-sm">{example.description}</p>
          )}

          <div className="flex flex-wrap gap-8 justify-center mb-6">
            <ExampleCard title={example.titleBad} type="bad">
              <example.BadComponent />
            </ExampleCard>
            <ExampleCard title={example.titleGood} type="good">
              <example.GoodComponent />
            </ExampleCard>
          </div>
        </section>
      ))}
    </div>
  );
};

export default SectionContainer;
