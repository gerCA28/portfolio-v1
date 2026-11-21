import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { useMediaQuery } from "@/hooks/use-media-query";
import { ChevronRight } from "lucide-react";



const jobs = [
  {
    title: "Desarrollador de software",
    company: "Patitas360",
    startDate: "Septiembre 2024",
    endDate: "Septiembre 2026",
    description: [
      "Desarrollo de la plataforma web patitas360.com.",
      "Renové la interfaz del buscador de veterinarios: convertí los diseños de Figma en componentes con React y TypeScript, cuidando la experiencia de usuario.",
      "Desarrollo de la primera version de la app móvil Patitas360, el cual permite a los dueños de mascotas tener un mejor control de sus mascotas, disponible en Play Store y App Store.",
      "Participé en el desarrollo del flujo de la app Consultia, un producto de Patitas360 que toma nota completa de una consulta veterinaria, reduciendo el tiempo de registro promedio de  40 minutos a menos de 5 minutos aproximadamente, disponible en Play Store y App Store."
    ]
  },
  {
    title: "Desarrollador de software",
    company: "MMG Import",
    startDate: "Septiembre 2026",
    endDate: "Actualidad",
    description: [
      "Desarrollo de la plataforma web mmg-import.com.",
      "Implementé un sistema de gestión de clientes, con funcionalidades de registro, edición y eliminación de datos.",
      "Desarrollé la automatización de procesos de registro de productos, reduciendo considerablemente el tiempo de registro de cada producto de 15 minutos a 2 minutos aproximadamente."
    ]
  }
]

const tabClassName =
  'flex h-[calc(2rem+1px)] items-center justify-center bg-transparent px-2 py-4 font-inherit text-sm font-normal leading-5 break-keep whitespace-nowrap text-neutral-600 outline-none select-none hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white data-active:text-neutral-950 dark:text-neutral-300 dark:hover:text-white dark:data-active:text-white bg-transparent';

const panelClassName =
  'col-start-1 row-start-1 flex w-full items-center justify-center p-0 text-center text-sm text-neutral-950 outline-none focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-1 focus-visible:outline-neutral-950 dark:focus-visible:outline-white dark:text-white ' +
  '[transition:opacity_175ms_ease,translate_350ms_cubic-bezier(0.22,1,0.36,1)] ' +
  'data-starting-style:opacity-0 data-ending-style:opacity-0 ' +
  'motion-safe:data-starting-style:data-[activation-direction=left]:translate-x-[-50%] ' +
  'motion-safe:data-starting-style:data-[activation-direction=right]:translate-x-[50%] ' +
  'motion-safe:data-ending-style:data-[activation-direction=left]:translate-x-[50%] ' +
  'motion-safe:data-ending-style:data-[activation-direction=right]:translate-x-[-50%]';

export function TabsJobs() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <Tabs defaultValue="Patitas360" className="w-full" orientation={isMobile ? "horizontal" : "vertical"}>
      <TabsList variant={"line"} className="bg-transparent relative z-1 -mb-px flex gap-4 mt-4 border-b pb-4 md:border-r md:border-b-0">
        {jobs.map((job, index) => (
          <TabsTrigger className={tabClassName + 'rounded-none'} value={`job-${index}`}>
            {job.company}
          </TabsTrigger>
        ))}
      </TabsList>
      <div className='relative grid min-h-32 w-full grid-cols-1 overflow-hidden bg-white dark:bg-neutral-950'>
        {jobs.map((job, index) => (
          <TabsContent className={panelClassName} value={`job-${index}`}>
            <Card className="bg-transparent">
              <CardContent className="text-sm text-muted-foreground">
                <div key={index} className='flex flex-col gap-2 md:text-left text-sm'>
                  <div className='flex flex-col gap-1'>
                    <p className='text-start text-base font-bold'>
                      <span className='text-white'>{job.company}</span>
                    </p>
                    <p className='text-start'>{job.startDate} - {job.endDate}</p>
                  </div>
                  <ul className='flex flex-col gap-2 mt-2'>
                    {job.description.map((desc, descIndex) => (
                      <li key={`descripcion-${descIndex}`} className='text-gray-400 flex items-start gap-1'>
                        <ChevronRight color='green' className='shrink-0'/>
                        <p className="text-start">{desc}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
        <TabsContent className={panelClassName} value="overview">
            <Card>
              <CardHeader>
                <CardTitle>Overview</CardTitle>
                <CardDescription>
                  View your key metrics and recent project activity. Track progress
                  across all your active projects.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                You have 12 active projects and 3 pending tasks.
              </CardContent>
            </Card>
        </TabsContent>
        <TabsContent className={panelClassName} value="analytics">
            <Card>
                <CardHeader>
                    <CardTitle>Analytics</CardTitle>
                    <CardDescription>
                        Track performance and user engagement metrics. Monitor trends and
                        identify growth opportunities.
                    </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                    Page views are up 25% compared to last month.
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent className={panelClassName} value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Reports</CardTitle>
              <CardDescription>
                Generate and download your detailed reports. Export data in
                multiple formats for analysis.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              You have 5 reports ready and available to export.
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent className={panelClassName} value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
              <CardDescription>
                Manage your account preferences and options. Customize your
                experience to fit your needs.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Configure notifications, security, and themes.
            </CardContent>
          </Card>
        </TabsContent>
      </div>
    </Tabs>
  )
}
