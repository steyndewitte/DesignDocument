import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export function LayoutSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Layout</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs defaultValue="overzicht">
          <TabsList>
            <TabsTrigger value="overzicht">Overzicht</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="instellingen">Instellingen</TabsTrigger>
          </TabsList>
          <TabsContent value="overzicht" className="text-sm text-muted-foreground">
            De inhoud van het tabblad Overzicht.
          </TabsContent>
          <TabsContent value="details" className="text-sm text-muted-foreground">
            De inhoud van het tabblad Details.
          </TabsContent>
          <TabsContent value="instellingen" className="text-sm text-muted-foreground">
            De inhoud van het tabblad Instellingen.
          </TabsContent>
        </Tabs>

        <Separator />

        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Voorbeeldkaart</CardTitle>
            <CardDescription>
              Een kaart met titel, beschrijving en voettekst.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm">
            Kaarten gebruiken de <code>card</code>-tokens en nemen automatisch
            het thema over.
          </CardContent>
          <CardFooter>
            <Button size="sm">Actie</Button>
          </CardFooter>
        </Card>
      </CardContent>
    </Card>
  )
}
