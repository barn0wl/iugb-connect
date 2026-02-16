import { Link } from 'react-router-dom'
import { Star, FileText, Users, Calendar } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
          Welcome to IUGB Connect
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Your campus resource hub for reviews, past exams, clubs, and events
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Teacher Reviews */}
        <Link
          to="/teachers"
          className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Star className="w-6 h-6 text-primary-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Teacher Reviews
            </h2>
          </div>
          <p className="text-gray-600">
            Read and share reviews about teachers and courses. Get tips from
            fellow students for success.
          </p>
        </Link>

        {/* Past Exams */}
        <Link
          to="/documents"
          className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Study Materials
            </h2>
          </div>
          <p className="text-gray-600">
            Access past exam papers, notes, and study guides shared by your
            peers.
          </p>
        </Link>

        {/* Clubs */}
        <Link
          to="/clubs"
          className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Clubs & Organizations
            </h2>
          </div>
          <p className="text-gray-600">
            Discover student clubs, join WhatsApp groups, and get involved in
            campus life.
          </p>
        </Link>

        {/* Events */}
        <Link
          to="/events"
          className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Campus Events
            </h2>
          </div>
          <p className="text-gray-600">
            Stay updated on upcoming events, workshops, and activities on
            campus.
          </p>
        </Link>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Join the IUGB Community
        </h2>
        <p className="text-gray-600 mb-6">
          Create an account with your IUGB email to start sharing and accessing
          resources
        </p>
        <Link
          to="/register"
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
        >
          Get Started
        </Link>
      </div>
    </div>
  )
}
