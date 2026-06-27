import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

interface Props {
  title: string
  children: React.ReactNode
}

export function ChartCard({ title, children }: Props) {

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>

      <CardContent>
        {children}
      </CardContent>
    </Card>
  )
}
