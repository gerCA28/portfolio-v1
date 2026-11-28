import About from "./about.tsx";
import Experience from "./experience.tsx";
import Projects from "./projects.tsx";
import Navbar from "./navbar.tsx";

export default function Profile() {
  return (
  
   <div className="flex flex-col items-center">
    <Navbar />
    <div className="flex flex-col p-8">
      {/* Brief introduction of myself */}
      <div id="inicio" className='scroll-mt-24 mt-40 md:mt-56 flex flex-col md:flex-row items-center justify-center gap-8 p-4'>
        <div className='h-56 w-56 rounded-full overflow-hidden'>
          <img src="/public/perfil-reposo-papel.png" alt="profile-image" />
        </div>
        <section className='flex flex-col gap-4'> 
          <p className='md:text-left text-4xl font-bold'>
            Hola, soy <span className='text-white'>Gerson.</span>
          </p>
          <p className='text-sm flex flex-col max-w-96 md:text-left'>
            Soy desarrollador de software en Peru y me gusta pensar en soluciones creativas para resolver problemas.
          </p>
        </section>
      </div>
      {/* about me section */}
      <section id="sobre-mi" className="scroll-mt-24 flex flex-col">
        <About />
      </section>
     
      {/* Experience section */}
      <section id="experiencia" className="scroll-mt-24 flex flex-col">
        <Experience />
      </section>

      {/* Projects section */}
      <section id="proyectos" className="scroll-mt-24 flex flex-col">
        <Projects />
      </section>
    </div>
   </div>
  )
}