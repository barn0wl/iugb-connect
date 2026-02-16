export default function TeachersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Teachers & Reviews</h1>
        <p className="text-gray-600 mt-2">
          Browse teacher reviews and share your experience
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-lg shadow-sm">
        <input
          type="text"
          placeholder="Search for teachers or courses..."
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      {/* Placeholder for teacher list */}
      <div className="bg-white p-8 rounded-lg shadow-sm text-center">
        <p className="text-gray-500">
          Teacher reviews will appear here. This will be implemented in Week 3-4.
        </p>
      </div>
    </div>
  )
}
