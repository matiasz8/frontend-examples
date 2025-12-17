# Documentación: Cómo agregar nuevos ejemplos de buenas y malas prácticas

Este proyecto está pensado para que puedas agregar ejemplos de forma sencilla y extensible.
Aquí tienes una guía paso a paso.

---

## 1. Entender la estructura básica

- Las **secciones** (Tipado, DRY, Accesibilidad, etc.) se describen en el registro central:
  - `src/examples/sections.ts`
- Cada sección contiene una lista de **pares de componentes**:
  - `BadComponent` (mal ejemplo)
  - `GoodComponent` (buen ejemplo)
- El layout (`SectionContainer` y `App`) solo leen esos datos y renderizan la UI.

---

## 2. Crear un nuevo par de ejemplo (Bad/Good)

Supongamos que quieres agregar un nuevo ejemplo a una sección existente (por ejemplo, `typing-any`).

1. **Crear los componentes de ejemplo**

   En la carpeta de la sección correspondiente (por ejemplo `src/examples/Section1/`), crea:

   - `BadExampleN.tsx`
   - `GoodExampleN.tsx`

   Ejemplo simplificado:

   ```tsx
   // BadExample2.tsx
   const BadExample2 = () => {
     // ...código con mala práctica
     return <p>Malo: algo no óptimo aquí</p>;
   };

   export default BadExample2;
   ```

   ```tsx
   // GoodExample2.tsx
   const GoodExample2 = () => {
     // ...código mejorado
     return <p>Bueno: solución mejor diseñada</p>;
   };

   export default GoodExample2;
   ```

2. **Registrar el nuevo ejemplo en `sections.ts`**

   Abre `src/examples/sections.ts`:

   - Importa los nuevos componentes:

   ```ts
   import BadExample2 from "./Section1/BadExample2";
   import GoodExample2 from "./Section1/GoodExample2";
   ```

   - Agrega un nuevo objeto al array `examples` de la sección correspondiente:

   ```ts
   examples: [
     // ...ejemplos previos
     {
       id: "typing-any-advanced",
       titleBad: "❌ MALO: descripción corta",
       titleGood: "✅ BIEN: descripción corta",
       description: "Breve explicación de lo que se quiere mostrar.",
       tags: ["typescript", "typing"], // opcional
       BadComponent: BadExample2,
       GoodComponent: GoodExample2,
     },
   ];
   ```

3. **Listo**

- No es necesario modificar `SectionContainer` ni `App`.
- Al recargar la app, el nuevo par aparecerá automáticamente en la sección.

---

## 3. Crear una nueva sección (por ejemplo, DRY)

Si quieres agrupar ejemplos bajo un nuevo tema (por ejemplo, “Patrón DRY”):

1. **Crear la carpeta de sección (opcional, pero recomendado)**

   - Crea `src/examples/Section2/`.
   - Dentro, crea tus componentes `BadExampleN` y `GoodExampleN` como en el paso anterior.

2. **Registrar la nueva sección en `sections.ts`**

   En `src/examples/sections.ts`, añade un nuevo objeto al array `sections`:

   ```ts
   import BadDryExample1 from "./Section2/BadDryExample1";
   import GoodDryExample1 from "./Section2/GoodDryExample1";

   export const sections: ExampleSection[] = [
     // sección existente
     {
       id: "typing-any",
       name: "Tipado y uso de any",
       description: "...",
       examples: [
         /* ... */
       ],
     },
     // nueva sección
     {
       id: "dry-patterns",
       name: "Patrón DRY",
       description: "Ejemplos que muestran cómo evitar duplicación de lógica.",
       examples: [
         {
           id: "dry-basic",
           titleBad: "❌ MALO: lógica duplicada",
           titleGood: "✅ BIEN: lógica centralizada",
           description:
             "Comparación entre código con duplicación y una abstracción reutilizable.",
           tags: ["javascript", "design-patterns"],
           BadComponent: BadDryExample1,
           GoodComponent: GoodDryExample1,
         },
       ],
     },
   ];
   ```

3. **Navegación automática**

- El selector de secciones en `App.tsx` lee directamente el array `sections`.
- Al agregar esta nueva sección, aparecerá automáticamente como un botón en la barra de navegación.

---

## 4. Referencia rápida de tipos

Los tipos que usa el registro están definidos en `src/examples/model.ts`:

```ts
export interface ExampleComponentPair {
  id: string;
  titleBad: string;
  titleGood: string;
  description?: string;
  tags?: string[];
  BadComponent: ComponentType;
  GoodComponent: ComponentType;
}

export interface ExampleSection {
  id: string;
  name: string;
  description?: string;
  examples: ExampleComponentPair[];
}
```

Si sigues estas interfaces, tu sitio seguirá siendo extensible y consistente visualmente.
