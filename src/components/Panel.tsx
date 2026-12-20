import { ChevronDown, ChevronUp } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

type Props = {
  title: string
  description?: ReactNode
  children: ReactNode
}

export function Panel({ title, description, children }: Props) {
  const [open, setOpen] = useState(true)

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        <CardAction>
          <Button
            size="sm"
            variant="ghost"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <ChevronUp /> : <ChevronDown />}
            {open ? 'Свернуть' : 'Развернуть'}
          </Button>
        </CardAction>
      </CardHeader>
      {/* hidden, а не {open && ...}: состояние внутри children не теряется */}
      <CardContent hidden={!open}>{children}</CardContent>
    </Card>
  )
}
