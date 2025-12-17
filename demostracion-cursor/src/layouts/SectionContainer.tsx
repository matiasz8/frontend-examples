import ExampleCard from "../components/ExampleCard";
import BadExample1 from "../examples/Section1/BadExample1";
import GoodExample1 from "../examples/Section1/GoodExample1";

const SectionContainer: React.FC = () => {
  return (
    <div className="mx-auto max-w-6xl p-8">
      <h1 className="text-3xl font-extrabold mb-8 text-indigo-700">
        Sección 1: Demostración de Buenas Prácticas
      </h1>

      <div className="flex flex-wrap gap-8 justify-center mb-10">
        <ExampleCard title="❌ MALO: Uso de Any" type="bad">
          <BadExample1 />
        </ExampleCard>
        <ExampleCard title="✅ BIEN: Tipado Estricto" type="good">
          <GoodExample1 />
        </ExampleCard>
      </div>
    </div>
  );
};

export default SectionContainer;
