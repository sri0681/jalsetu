import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function BlogCard({
  slug,
  title,
  excerpt,
  date,
}: {
  slug: string
  title: string
  excerpt: string
  date: string
}) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <img
          src={`/images/blog/${slug}.jpg`}
          alt={title}
          className="aspect-[16/9] w-full rounded-lg object-cover bg-muted"
        />
        <CardTitle className="mt-4">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground flex-1">{excerpt}</CardContent>
      <CardFooter className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{date}</span>
        <Link className="underline" href={`/blog/${slug}`}>
          Read more
        </Link>
      </CardFooter>
    </Card>
  )
}
