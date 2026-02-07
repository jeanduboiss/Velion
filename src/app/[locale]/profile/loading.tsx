export default function ProfileLoading() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto animate-pulse">
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-2">
            <div className="h-10 w-40 bg-white/10 rounded-lg" />
            <div className="h-5 w-56 bg-white/5 rounded-lg" />
          </div>
          <div className="flex gap-2">
            <div className="h-10 w-24 bg-white/10 rounded-lg" />
            <div className="h-10 w-32 bg-white/10 rounded-lg" />
          </div>
        </div>
        <div className="border border-white/10 rounded-lg p-6 space-y-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 w-24 bg-white/10 rounded" />
              <div className="h-10 w-full bg-white/5 rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
