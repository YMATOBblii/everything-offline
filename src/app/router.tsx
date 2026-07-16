import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from '../App'
import { MainLayout } from '../layouts/MainLayout'
import { HomePage } from '../pages/Home'

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: '/',
            element: <HomePage />,
          },
        ],
      },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
