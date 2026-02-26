interface Props{
  name: string,
  status: string,
  image: string
}

function Card(p: Props) { 
  return (
    <>
    <div className={`${p.status == 'Alive' ? 'border-green-500 border-2' : 'border-red-700 border-2'} flex w-full bg-gray-700 rounded-xl overflow-hidden hover:scale-102 hover:bg-gray-800 transition-transform duration-300`}>
      <div>
        <img src={p.image} alt={p.name} />
      </div>
      <div className="flex flex-col gap-2 w-full justify-center items-center">
        <h2 className="text-xl font-bold">{p.name}</h2>
        <div className="flex gap-2">
          <h3 className="text-sm">{p.status}</h3>
        </div>
      </div>
    </div>
    </>
  )
}
export default Card