export function DashboardShell({ children, className, ...props }) {
  return (
    <div className="flex min-h-screen flex-col space-y-6 w-full" {...props}>
      <div className="flex-1 space-y-4 w-full">{children}</div>
    </div>
  )
}

