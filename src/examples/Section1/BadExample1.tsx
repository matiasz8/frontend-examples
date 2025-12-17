// Muestra cómo una función pierde verificación de tipos con `any`.
function processDataBad(data: any) {
  // TypeScript no protesta si llamamos a un método inexistente
  // @ts-ignore: simulamos un error en runtime
  return data.nonExistentMethod()
}

const BadExample1 = () => {
  let result = ''
  try {
    processDataBad({ value: 10, name: 'Test' })
    result = 'Se llamó nonExistentMethod sin que TS advirtiera, provocando error.'
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    result = `Falló en runtime por usar any: ${message}`
  }

  return <p>Resultado (runtime): {result}</p>
}

export default BadExample1

