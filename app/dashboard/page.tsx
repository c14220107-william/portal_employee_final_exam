import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import LogoutButton from '@/app/dashboard/LogoutButton'
import { Suspense } from 'react'

async function AnnouncementsList() {
  const supabase = await createClient()
  
  const { data: announcements } = await supabase
    .from('announcements')
    .select('*')
    .order('created_at', { ascending: false })

  if (!announcements || announcements.length === 0) {
    return (
      <div className="bg-white shadow rounded-lg p-6 text-center">
        <p className="text-gray-500">No announcements available.</p>
        <p className="text-sm text-gray-400 mt-2">
          Create the announcements table in your Supabase database to see data here.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {announcements.map((announcement) => (
        <div
          key={announcement.id}
          className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow"
        >
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {announcement.title} - {announcement.author}
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              {announcement.content}
            </p>
            <p className="text-xs text-gray-400">
              {new Date(announcement.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

function AnnouncementsLoading() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white shadow rounded-lg p-6 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-5/6 mb-4"></div>
          <div className="h-2 bg-gray-200 rounded w-1/2"></div>
        </div>
      ))}
    </div>
  )
}

export default async function DashboardPage() {
  const supabase = await createClient()

  
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="mt-2 text-sm text-gray-600">
                Welcome, <span className="font-medium">{user.email}</span>
              </p>
            </div>
            <LogoutButton />
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Announcements</h2>
            
            <Suspense fallback={<AnnouncementsLoading />}>
              <AnnouncementsList />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}
