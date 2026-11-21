import { ChevronRight } from "lucide-react";

const tecnologies = [
  "React",
  "TypeScript",
  "Node.js",
  "React Router",
  "Drizzle",
  "Trigger.dev",
  "Langraph"
]

const Tecnologies = () => {
  return (
    <div className='md:text-left text-sm'>
      <p>Estas son algunas de las tecnologías con las que he estado trabajando:</p>
      <ul className='flex flex-col flex-wrap gap-2 mt-4 h-36'>
        {tecnologies.map((t,i)=><li key={`${t}-${i}`} className='flex items-center gap-1'><ChevronRight color='green'/>{t}</li>)}
      </ul>
    </div>
  )
}

const about = () => {
    return(
      <div className='flex flex-col gap-4 mt-28 md:mt-40 max-w-2xl self-center'>
        <div className='flex flex-row justify-center items-center gap-8 mt-16'>
          <hr className='hidden md:block max-w-2xl w-60'/>
          <p className='text-2xl font-bold whitespace-nowrap'>&lt; Sobre mí /&gt;</p>
          <hr className='hidden md:block max-w-2xl w-60'/>
        </div>
        <div className='md:text-left text-sm'>
          <p>He trabajado cerca de 2 años en proyectos de desarrollo web y móvil, ademas del uso de la inteligencia artificial como herramienta de apoyo.</p>
        </div>
        <Tecnologies />
      </div>
    )
}

export default about