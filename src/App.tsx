import { ThemeModeControl } from "./components/ui/ThemeModeControl"
import { Container } from "./components/layout/Container";

console.log(document.documentElement.dataset.theme)
console.log(document.documentElement.hasAttribute("data-theme"))

export const App = () => {
  return (
    <main className="min-h-screen bg-page text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <ThemeModeControl />
      </div>

      <Container className="py-8">
        <div className="border border-dashed p-6">
          <h1>Container Test</h1>
          <p>
            Testing responsive container.
          </p>
        </div>
      </Container>
    </main>
  );
}