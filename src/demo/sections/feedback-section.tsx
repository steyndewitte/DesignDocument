import { toast } from "sonner"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function FeedbackSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Feedback</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertTitle>Let op</AlertTitle>
          <AlertDescription>
            Dit is een standaard melding in het Evergreen-thema.
          </AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertTitle>Fout</AlertTitle>
          <AlertDescription>
            Er is iets misgegaan. Probeer het opnieuw.
          </AlertDescription>
        </Alert>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
        <div className="flex items-center gap-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Button
            variant="secondary"
            onClick={() => toast.success("Opgeslagen!", { description: "Je wijzigingen zijn bewaard." })}
          >
            Toon toast
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
