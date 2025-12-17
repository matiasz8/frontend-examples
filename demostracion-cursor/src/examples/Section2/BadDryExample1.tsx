type ProductStatus = 'active' | 'deprecated'

// Ejemplo MALO: duplicamos la lógica de chequeo de estado y formato de moneda
// en cada función que calcula el precio.
function getPriceProductA(price: number, status: ProductStatus) {
  if (status === 'deprecated') {
    return 'N/A'
  }
  // Lógica duplicada
  return `US$ ${price.toFixed(2)}`
}

function getPriceProductB(price: number, status: ProductStatus) {
  if (status === 'deprecated') {
    return 'N/A'
  }
  // Lógica duplicada
  return `US$ ${price.toFixed(2)}`
}

const BadDryExample1 = () => {
  const priceA = getPriceProductA(10, 'active')
  const priceB = getPriceProductB(15.5, 'active')

  return (
    <div className="space-y-2 text-sm">
      <p>Producto A: {priceA}</p>
      <p>Producto B: {priceB}</p>
      <p className="text-red-700">
        La lógica de formato y chequeo de estado está duplicada en ambas funciones.
      </p>
    </div>
  )
}

export default BadDryExample1


