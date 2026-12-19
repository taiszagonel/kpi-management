import type { ComponentProps } from 'react'
import { NavLink } from 'react-router'
import { cn } from '@/lib/utils'

type PropsLink = Omit<ComponentProps<typeof NavLink>, 'className'> & { className?: string }

// Recebe a classe como texto, para que o `asChild` do tooltip possa mesclá-la.
export function LinkNavegacao({ className, ...props }: PropsLink) {
  return <NavLink {...props} className={({ isActive }) => cn(className, isActive && 'bg-sidebar-accent text-sidebar-foreground')} />
}
