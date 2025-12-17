type ProductStatus = 'active' | 'deprecated'

// Abstracción que contiene el conocimiento único de cómo se formatea el precio.
function formatCurrency(price: number) {
  return `US$ ${price.toFixed(2)}`
}

// Las funciones A y B solo contienen la lógica específica de su contexto.
function getPriceProductA(price: number, status: ProductStatus) {
  if (status === 'deprecated') {
    return 'N/A'
  }
  return formatCurrency(price)
}

function getPriceProductB(price: number, status: ProductStatus) {
  if (status === 'deprecated') {
    return 'N/A'
  }
  return formatCurrency(price)
}

const GoodDryExample1 = () => {
  const priceA = getPriceProductA(10, 'active')
  const priceB = getPriceProductB(15.5, 'active')

  return (
    <div className="space-y-2 text-sm">
      <p>Producto A: {priceA}</p>
      <p>Producto B: {priceB}</p>
      <p className="text-green-700">
        La lógica de formato de moneda y el chequeo de estado están centralizados en una
        única abstracción reutilizable.
      </p>
    </div>
  )
}

export default GoodDryExample1


