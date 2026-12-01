import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Link } from 'react-router-dom'
import SkyModel from '../assets/models/Sky'
import Loader from '../components/Loader'
import Plane from '../assets/models/plane'
import profileImage from '../assets/images/profile.jpg'

const About = () => {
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
              isFlyingToDestination
              flightPath="vertical"
              flightDestination={planeDestination}
              planeScale={planeScale}
              planePosition={planePosition}
              rotation={[0, 20, 0]}
            />
          </Suspense>
        </Canvas>
      </div>
      <main className="relative z-10 mx-auto grid min-h-screen w-full max-w-7xl items-center px-6 pb-12 pt-28 sm:px-10 lg:grid-cols-2 lg:px-12">
        <div aria-hidden="true" className="hidden lg:block" />
        <article className="w-full max-w-xl rounded-3xl border border-white/20 bg-slate-950/75 p-8 text-white shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-10 lg:justify-self-end">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <img
              src={profileImage}
              alt="Portrait of Lucas"
              className="h-36 w-36 shrink-0 self-center rounded-2xl border border-white/20 object-cover shadow-lg sm:h-40 sm:w-40 sm:self-auto"
            />
            <div className="min-w-0">
              <p className="mb-4 inline-flex rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-2 text-sm font-semibold tracking-wide text-sky-200">
                Software Developer
              </p>
              <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Hi, I’m Lucas.</h1>
              <p className="text-base leading-7 text-slate-200">
                I’ve worked with a company and continued developing my skills as a software
                developer.
              </p>
              <Link
                to="/projects"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
              >
                Explore my projects
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </article>
      </main>
    </section>
  )
}

export default About