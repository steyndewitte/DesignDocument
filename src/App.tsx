import { ThemeToggle } from "@/components/theme-toggle"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ColorPalette } from "@/demo/color-palette"
import { ButtonsSection } from "@/demo/sections/buttons-section"
import { FeedbackSection } from "@/demo/sections/feedback-section"
import { FormsSection } from "@/demo/sections/forms-section"
import { LayoutSection } from "@/demo/sections/layout-section"
import { OverlaysSection } from "@/demo/sections/overlays-section"

function App() {
  return (
    <TooltipProvider>
      <header className="bg-background/80 sticky top-0 z-10 border-b backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <div>
            <h1 className="font-heading text-xl font-normal tracking-wide">
              Evergreen Design System
            </h1>
            <p className="text-muted-foreground text-sm">
              shadcn-componenten in het Evergreen-thema
            </p>
          </div>
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
        <ColorPalette />
        <ButtonsSection />
        <FormsSection />
        <OverlaysSection />
        <FeedbackSection />
        <LayoutSection />
      </main>
      <Toaster />
    </TooltipProvider>
  )
}

export default App
