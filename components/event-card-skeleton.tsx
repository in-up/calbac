import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function EventCardSkeleton() {
  return (
    <Card className="w-[300px] flex-shrink-0">
      <CardHeader className="pb-4">
        <Skeleton className="h-5 w-3/4" />
      </CardHeader>
      <CardContent className="space-y-4 pt-0">
        <div className="flex items-start gap-3">
          <Skeleton className="h-4 w-4 mt-1" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[150px]" />
            <Skeleton className="h-3 w-[120px]" />
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Skeleton className="h-4 w-4 mt-1" />
          <Skeleton className="h-4 w-[100px]" />
        </div>
        <div className="bg-muted/30 p-3 rounded-lg">
            <Skeleton className="h-10 w-full" />
        </div>
      </CardContent>
    </Card>
  )
}
