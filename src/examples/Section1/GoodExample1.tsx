// Define una interfaz clara para la estructura de datos.
interface MyData {
  value: number
  name: string
}

// La función solo acepta el tipo correcto, previniendo errores.
function processDataGood(data: MyData) {
  // El autocompletado funciona y previene errores tipográficos.
  return data.value + 5
}

const GoodExample1 = () => {
  const data = { value: 10, name: 'Test' }
  const result = processDataGood(data)
  return <p>Resultado: {result}</p>
}

export default GoodExample1


