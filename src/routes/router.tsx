import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'

import { AppLayout } from '@/layouts/AppLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { ProtectedRoute, GuestOnlyRoute } from './guards'
import { FullPageSpinner } from '@/components/ui/spinner'

const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'))
const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('@/features/auth/pages/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('@/features/auth/pages/ResetPasswordPage'))
const VerifyEmailPage = lazy(() => import('@/features/auth/pages/VerifyEmailPage'))

const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'))
const AnalyticsPage = lazy(() => import('@/features/analytics/pages/AnalyticsPage'))

const ConstitutionPrincipleListPage = lazy(() => import('@/features/constitution/pages/ConstitutionPrincipleListPage'))
const DailyReflectionListPage = lazy(() => import('@/features/reflection/pages/DailyReflectionListPage'))
const JournalEntryListPage = lazy(() => import('@/features/journal/pages/JournalEntryListPage'))
const MirrorTestEntryListPage = lazy(() => import('@/features/mirror/pages/MirrorTestEntryListPage'))
const HabitListPage = lazy(() => import('@/features/habits/pages/HabitListPage'))
const HabitDetailPage = lazy(() => import('@/features/habits/pages/HabitDetailPage'))
const MissionListPage = lazy(() => import('@/features/mission/pages/MissionListPage'))
const GoalListPage = lazy(() => import('@/features/mission/pages/GoalListPage'))
const DecisionEntryListPage = lazy(() => import('@/features/decisions/pages/DecisionEntryListPage'))
const WisdomEntryListPage = lazy(() => import('@/features/wisdom/pages/WisdomEntryListPage'))
const LifeEventListPage = lazy(() => import('@/features/timeline/pages/LifeEventListPage'))

const SettingsPage = lazy(() => import('@/pages/SettingsPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<FullPageSpinner />}>{element}</Suspense>
}

export const router = createBrowserRouter([
  {
    element: <GuestOnlyRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: '/login', element: withSuspense(<LoginPage />) },
          { path: '/register', element: withSuspense(<RegisterPage />) },
          { path: '/forgot-password', element: withSuspense(<ForgotPasswordPage />) },
          { path: '/reset-password', element: withSuspense(<ResetPasswordPage />) },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [{ path: '/verify-email', element: withSuspense(<VerifyEmailPage />) }],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/dashboard', element: withSuspense(<DashboardPage />) },
          { path: '/analytics', element: withSuspense(<AnalyticsPage />) },
          { path: '/constitution', element: withSuspense(<ConstitutionPrincipleListPage />) },
          { path: '/reflections', element: withSuspense(<DailyReflectionListPage />) },
          { path: '/journal', element: withSuspense(<JournalEntryListPage />) },
          { path: '/mirror-test', element: withSuspense(<MirrorTestEntryListPage />) },
          { path: '/habits', element: withSuspense(<HabitListPage />) },
          { path: '/habits/:habitId', element: withSuspense(<HabitDetailPage />) },
          { path: '/mission', element: withSuspense(<MissionListPage />) },
          { path: '/mission/goals', element: withSuspense(<GoalListPage />) },
          { path: '/decisions', element: withSuspense(<DecisionEntryListPage />) },
          { path: '/wisdom', element: withSuspense(<WisdomEntryListPage />) },
          { path: '/timeline', element: withSuspense(<LifeEventListPage />) },
          { path: '/settings', element: withSuspense(<SettingsPage />) },
        ],
      },
    ],
  },
  { path: '/', element: <Navigate to="/dashboard" replace /> },
  { path: '*', element: withSuspense(<NotFoundPage />) },
])
