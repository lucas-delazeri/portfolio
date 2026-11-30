import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import SkyModel from '../assets/models/Sky'
import Loader from '../components/Loader'
import Plane from '../assets/models/plane'
import ProjectCard from '../components/ProjectCard'
import { car, estate, pricewise, snapgram, summiz, graduation_cap } from '../assets/icons'

const projects = [
  {
    name: 'CampusHub',
    category: 'Education',
    description: 'CampusHub is a modern Android application designed for university students to discover, manage, and register for campus events. Built with Jetpack Compose and Firebase, it offers a seamless and interactive experience for student integration. ',
    icon: graduation_cap,
    githubUrl: 'https://github.com/lucas-delazeri/CampusHub',
  },
  {
    name: 'Snapgram',
    category: 'Photo sharing',
    description: 'An image-sharing experience for discovering creators and engaging with posts.',
    icon: snapgram,
  },
  {
    name: 'Summiz',
    category: 'AI',
    description: 'An AI-powered tool that turns long articles into concise summaries.',
    icon: summiz,
  },
  {
    name: 'Pricewise',
    category: 'Price tracking',
    description: 'A product price tracker for monitoring changes and finding better deals.',
    icon: pricewise,
  },
  {
    name: 'Car',
    category: 'Automotive',
    description: 'A vehicle discovery experience for exploring cars and rental options.',
    icon: car,
  },
  {
    name: 'Estate',
    category: 'Real estate',
    description: 'A real estate browsing experience for discovering properties.',
    icon: estate,
  },
]

const Projects = () => {
  const isMobile = window.innerWidth < 768
  const planeScale = isMobile ? [1.5, 1.5, 1.5] : [3, 3, 3]
  const planePosition = isMobile ? [-1.3, 5, 0] : [-7, 5, -5]
  const planeDestination = isMobile ? [-1, -1.5, 0] : [-3, -1.5, -5]

  return (
    <section className="relative min-h-screen w-full">
      <div className="pointer-events-none fixed inset-0 z-0">
        <Canvas
          className="h-full w-full"
          camera={{ near: 0.1, far: 1000, position: [0, 0, 5], fov: 75 }}
        >
          <Suspense fallback={<Loader />}>
            <directionalLight position={[10, 10, 10]} intensity={1.5} />
            <ambientLight intensity={0.6} />
            <hemisphereLight skyColor="#b1e1ff" groundColor="#000000" intensity={0.01} />
            <SkyModel rotationY={0} />
            <Plane
              isFlyingToProjects
              flightPath="vertical"
              flightDestination={planeDestination}
              planeScale={planeScale}
              planePosition={planePosition}
              rotation={[0, 20, 0]}
            />
          </Suspense>
        </Canvas>
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
        <div className="pointer-events-auto absolute bottom-4 left-[36%] right-6 top-16 flex flex-col">
          <h2 className="mb-3 text-center text-2xl font-bold text-slate-900">Projects</h2>
          <div className="grid min-h-0 flex-1 grid-cols-2 content-start gap-3 overflow-y-auto pr-2">
            {projects.map((project) => (
              <ProjectCard key={project.name} {...project} compact />
            ))}
          </div>
        </div>
      </div>
      <section
        aria-labelledby="projects-heading"
        className="relative z-10 mt-[100vh] px-6 pb-12 lg:hidden"
      >
        <h2 id="projects-heading" className="mb-6 text-center text-3xl font-bold text-slate-900">
          Projects
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} {...project} />
          ))}
        </div>
      </section>
    </section>
  )
}

export default Projects