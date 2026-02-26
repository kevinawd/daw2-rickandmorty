import { useState, useEffect } from "react"
import type { Personaje } from "../types"

const usePersonajes = () => {

  const [personajes, setPersonaje] = useState<Personaje[]>([])

  useEffect(() => {
    const traerPersonajes = async () => {
      try {
        const respuesta = await fetch("https://rickandmortyapi.com/api/character/?page=19")
        const datos = await respuesta.json()
        const listadoReal = datos.results.map((p:any) => ({
          name: p.name,
          status: p.status,
          image: p.image
        }));

        setPersonaje(listadoReal)
      } catch (error) {
        console.error(error)
      }
    }

    traerPersonajes()
  }, [])

  return { personajes
   }
}

export default usePersonajes