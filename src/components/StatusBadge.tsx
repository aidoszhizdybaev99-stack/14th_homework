import { CircleCheck, Clock, PackageCheck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { STATUS_LABELS, type CarStatus } from '../../shared/inventory'

const STYLES = {
  available: { icon: CircleCheck, className: 'text-ok' },
  reserved: { icon: Clock, className: 'text-warn' },
  sold: { icon: PackageCheck, className: 'text-muted-foreground' },
}

export function StatusBadge({ status }: { status: CarStatus }) {
  const { icon: Icon, className } = STYLES[status]
  return (
    <Badge variant="outline" className={className}>
      <Icon /> {STATUS_LABELS[status]}
    </Badge>
  )
}
