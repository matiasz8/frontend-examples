import BadExample1 from "./Section1/BadExample1";
import GoodExample1 from "./Section1/GoodExample1";
import BadDryExample1 from "./Section2/BadDryExample1";
import GoodDryExample1 from "./Section2/GoodDryExample1";
import type { ExampleSection } from "./model";

// Registro central de secciones y ejemplos.
// Para agregar un nuevo ejemplo:
// 1. Crea BadExampleN y GoodExampleN en la carpeta de sección adecuada.
// 2. Impórtalos aquí.
// 3. Añade un nuevo objeto al array `examples` de la sección correspondiente.
export const sections: ExampleSection[] = [
  {
    id: "typing-any",
    name: "Tipado y uso de any",
    description:
      "Ejemplos que muestran por qué el uso de `any` rompe la seguridad de tipos y cómo solucionarlo con tipado estricto.",
    examples: [
      {
        id: "typing-any-basic",
        titleBad: "❌ MALO: Uso de any",
        titleGood: "✅ BIEN: Tipado estricto",
        description:
          "Se compara una función que usa `any` con otra que define una interfaz clara para sus datos.",
        tags: ["typescript", "typing"],
        BadComponent: BadExample1,
        GoodComponent: GoodExample1,
      },
    ],
  },
  {
    id: "dry-patterns",
    name: "Patrón DRY",
    description:
      "Ejemplos que muestran cómo la duplicación de lógica genera problemas y cómo centralizarla en una sola abstracción.",
    examples: [
      {
        id: "dry-basic",
        titleBad: "❌ MALO: lógica duplicada",
        titleGood: "✅ BIEN: lógica centralizada",
        description:
          "Dos funciones repiten la misma lógica de formato de moneda y chequeo de estado; luego se extrae a una función reutilizable.",
        tags: ["javascript", "dry", "design-patterns"],
        BadComponent: BadDryExample1,
        GoodComponent: GoodDryExample1,
      },
    ],
  },
];
