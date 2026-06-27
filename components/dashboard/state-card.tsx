import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

interface Props {
  title: string
  value: string
  trend?: string
  positive?: boolean
}

export function StatsCard({
  title,
  value,
  trend,
  positive
}: Props) {

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="text-2xl font-bold">
          {value}
        </div>

        {trend && (
          <p
            className={`text-xs ${
              positive ? "text-green-600" : "text-red-600"
            }`}
          >
            {trend}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
