import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

export function FormsSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Formulieren</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Naam</Label>
          <Input id="name" placeholder="Jouw naam" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email-disabled">E-mail (disabled)</Label>
          <Input id="email-disabled" placeholder="naam@voorbeeld.nl" disabled />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Bericht</Label>
          <Textarea id="message" placeholder="Typ hier je bericht…" />
        </div>
        <div className="space-y-2">
          <Label>Smaak</Label>
          <Select>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Kies een smaak" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="salmon">Zalmroze</SelectItem>
              <SelectItem value="mint">Mintgroen</SelectItem>
              <SelectItem value="blue">Lichtblauw</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Checkbox id="terms" defaultChecked />
            <Label htmlFor="terms">Akkoord met de voorwaarden</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="notifications" defaultChecked />
            <Label htmlFor="notifications">Meldingen aan</Label>
          </div>
        </div>
        <RadioGroup defaultValue="light" className="space-y-1">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="light" id="r-light" />
            <Label htmlFor="r-light">Licht</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="dark" id="r-dark" />
            <Label htmlFor="r-dark">Donker</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="system" id="r-system" />
            <Label htmlFor="r-system">Systeem</Label>
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  )
}
