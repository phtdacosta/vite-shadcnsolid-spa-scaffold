import { createSignal } from "solid-js"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "~/components/ui/card"
import { Separator } from "~/components/ui/separator"

export default function App() {
  const [count, setCount] = createSignal(0)

  return (
    <div class="min-h-screen bg-background text-foreground">
      <div class="mx-auto max-w-3xl p-6 space-y-6">
        <header class="space-y-2">
          <div class="flex items-center gap-3">
            <h1 class="text-2xl font-semibold tracking-tight">shadcn-solid (SPA)</h1>
            <Badge variant="secondary">Vite + Solid</Badge>
          </div>
          <p class="text-sm text-muted-foreground">
            Basic components wired up with Tailwind classes + CSS variables.
          </p>
        </header>

        <Separator />

        <Card>
          <CardHeader>
            <CardTitle>Counter</CardTitle>
            <CardDescription>
              Proves variants + styling are hooked up.
            </CardDescription>
          </CardHeader>

          <CardContent class="flex items-center gap-3">
            <Button onClick={() => setCount((c) => c + 1)}>
              Clicked {count()} times
            </Button>

            <Button variant="outline" onClick={() => setCount(0)}>
              Reset
            </Button>

            <Badge variant="outline">State: {count()}</Badge>
          </CardContent>

          <CardFooter class="flex items-center justify-between">
            <span class="text-xs text-muted-foreground">
              Try toggling <code>data-kb-theme="dark"</code>.
            </span>
            <Button variant="ghost">Ghost</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
