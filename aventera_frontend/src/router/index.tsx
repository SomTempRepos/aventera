import { createBrowserRouter } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'
import HomePage from '@/pages/HomePage'
import ServicePage from '@/pages/ServicePage'
import NotFoundPage from '@/pages/NotFoundPage'

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppShell />,
      children: [
        { index: true,           element: <HomePage /> },
        { path: 'services/:slug', element: <ServicePage /> },
        { path: '*',             element: <NotFoundPage /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL }
)