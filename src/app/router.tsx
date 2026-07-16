import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from '../App'
import { MainLayout } from '../layouts/MainLayout'

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <App />,
      },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
