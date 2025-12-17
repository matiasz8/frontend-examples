import type { ComponentType } from 'react'

// Par de componentes que representan un ejemplo malo/bueno
export interface ExampleComponentPair {
  id: string
  titleBad: string
  titleGood: string
  description?: string
  tags?: string[]
  BadComponent: ComponentType
  GoodComponent: ComponentType
}

// Agrupa varios ejemplos bajo una misma temática/sección
export interface ExampleSection {
  id: string
  name: string
  description?: string
  examples: ExampleComponentPair[]
}


