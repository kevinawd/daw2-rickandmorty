import usePersonajes from "./hooks/useApi"
import Card from "./components/card"
import "./App.css"

function App() {

  const { personajes } = usePersonajes()

  return (
    <>
      <h1 className="text-2xl font-bold text-center mt-6">Personajes</h1>

      <div className="grid box-border p-10 w-full p-1/15 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {personajes.map((p, index) => (
        <Card
          key={index}
          name={p.name}
          status={p.status}
          image={p.image}
        />
      ))}
      </div>
    </>
  )
}

export default App