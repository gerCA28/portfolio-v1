import { TabsJobs } from "./jobs"

const Experience = ()=>{
    return (
        <div className='flex flex-col gap-4 mt-16 max-w-2xl self-center'>
        <div className='flex flex-row justify-center items-center gap-8 mt-16'>
          <hr className='hidden md:block max-w-2xl w-60'/>
          <p className='text-2xl font-bold whitespace-nowrap'>&lt; Experiencia /&gt;</p>
          <hr className='hidden md:block max-w-2xl w-60'/>
        </div>
        <TabsJobs/>
      </div>
    )
}

export default Experience