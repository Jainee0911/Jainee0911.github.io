import { AnimatePresence, MotionConfig } from "motion/react"
import { useCallback, useEffect, useState } from "react"
import ClickSpark from "@/components/ClickSpark"
import { Hero } from "@/components/Hero"
import { Loader } from "@/components/Loader"
import { Nav } from "@/components/Nav"
import { Mochi } from "@/components/mochi/Mochi"
import { About, Certificates, Contact, Footer, OffKeyboard, Projects, Skills, TapeBands } from "@/components/sections"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

const SPARKS = ["#f23d86", "#ffa6c9", "#ffe66d", "#c9b8ff"]

export default function App() {
  const [loading, setLoading] = useState(true)
  const finish = useCallback(() => setLoading(false), [])

  // Hold the page still while the loader is up.
  useEffect(() => {
    document.documentElement.style.overflow = loading ? "hidden" : ""
  }, [loading])

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={150}>
        <AnimatePresence>{loading ? <Loader key="loader" onDone={finish} /> : null}</AnimatePresence>

        <ClickSpark sparkColor={SPARKS} shape="star" sparkCount={9} sparkSize={11} sparkRadius={28} duration={550}>
          <div className="overflow-x-clip">
            <a
              href="#projects"
              className="sr-only z-50 rounded-xl border-2 border-foreground bg-accent px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-14 focus:left-4"
            >
              Skip to projects
            </a>
            <Nav play={!loading} />
            <main>
              <Hero play={!loading} />
              <TapeBands />
              <Projects />
              <About />
              <Certificates />
              <OffKeyboard />
              <Skills />
              <Contact />
            </main>
            <Footer />
          </div>
        </ClickSpark>

        <Mochi active={!loading} />
        <Toaster position="bottom-center" />
      </TooltipProvider>
    </MotionConfig>
  )
}
