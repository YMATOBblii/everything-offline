import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from '../App'
import { MainLayout } from '../layouts/MainLayout'
import { ArchivePage } from '../pages/Archive/Archive'
import { AudioPage } from '../pages/Audio/Audio'
import { DeveloperPage } from '../pages/Developer/Developer'
import { HomePage } from '../pages/Home/Home'
import { ImagesPage } from '../pages/Images/Images'
import { PDFPage } from '../pages/PDF/PDF'
import { TextPage } from '../pages/Text/Text'
import { VideoPage } from '../pages/Video/Video'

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
          {
            path: '/images',
            element: <ImagesPage />,
          },
          {
            path: '/pdf',
            element: <PDFPage />,
          },
          {
            path: '/text',
            element: <TextPage />,
          },
          {
            path: '/developer',
            element: <DeveloperPage />,
          },
          {
            path: '/archive',
            element: <ArchivePage />,
          },
          {
            path: '/audio',
            element: <AudioPage />,
          },
          {
            path: '/video',
            element: <VideoPage />,
          },
        ],
      },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
