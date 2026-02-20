import Link from "next/link"
import {
  Card,
  CardHeader,
  CardContent
} from "@/components/ui/card"
import Image from "next/image"

type CategoryType = {
  id: string
  title: string
  image: string
  description: string
  href: string
}

type CategoryProps = {
  categories: CategoryType[]
}

export default function Category({ categories }: CategoryProps) {
  return (
    <>
      {categories.map((category) => (
        <Link key={category.id} href={category.href}>
          <Card
            className="
              w-full
              max-w-[280px]
              sm:max-w-sm
              cursor-pointer
              bg-white/5
              backdrop-blur-md
              border border-white/10
              hover:border-yellow-400
              transition-all
              duration-300
              text-white
              mx-auto
            "
          >
            <CardHeader className="p-0">
              <div className="relative h-28 sm:h-40 w-full">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  priority={true}
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
            </CardHeader>

            <CardContent className="p-0 text-center space-y-1">
              <h2 className="text-sm sm:text-lg font-serif">
                {category.title}
              </h2>

              <p className="text-[11px] sm:text-sm text-purple-200 leading-tight">
                {category.description}
              </p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </>
  )
}

