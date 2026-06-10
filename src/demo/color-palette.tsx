import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const tokens = [
  { name: "background", className: "bg-background text-foreground" },
  { name: "foreground", className: "bg-foreground text-background" },
  { name: "card", className: "bg-card text-card-foreground" },
  { name: "primary", className: "bg-primary text-primary-foreground" },
  { name: "secondary", className: "bg-secondary text-secondary-foreground" },
  { name: "accent", className: "bg-accent text-accent-foreground" },
  { name: "muted", className: "bg-muted text-muted-foreground" },
  {
    name: "destructive",
    className: "bg-destructive text-destructive-foreground",
  },
  { name: "border", className: "bg-border text-foreground" },
  { name: "ring", className: "bg-ring text-background" },
]

export function ColorPalette() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Kleurtokens</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {tokens.map((token) => (
            <div
              key={token.name}
              className={`flex h-20 items-end rounded-lg border p-2 text-xs font-medium ${token.className}`}
            >
              {token.name}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
