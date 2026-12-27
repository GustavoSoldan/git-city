import { createBrowserRouter } from 'react-router-dom'

import { AppLayout } from './pages/_layouts/app-layout'
import { CityPage } from './pages/app/city'
import { Home } from './pages/app/home'
import { ErrorPage } from './pages/error-page/error-page'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/:username', element: <CityPage /> },
    ],
  },
])
