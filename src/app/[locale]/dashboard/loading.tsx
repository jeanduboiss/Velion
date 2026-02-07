export default function DashboardLoading() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto animate-pulse">
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-2">
            <div className="h-10 w-48 bg-white/10 rounded-lg" />
            <div className="h-5 w-64 bg-white/5 rounded-lg" />
          </div>
          <div className="h-10 w-32 bg-white/10 rounded-lg" />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-white/10 rounded-lg p-6 h-64 bg-white/5" />
          <div className="border border-white/10 rounded-lg p-6 h-64 bg-white/5" />
        </div>
      </div>
    </div>
  )
}
