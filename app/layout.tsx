import './globals.css'
import Navbar from './components/nav'
import Footer from './components/footer'
import { Geist, Geist_Mono } from 'next/font/google'

const geistSans = Geist({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
})

export const metadata = {
  title: 'Ben Van Laningham',
  description: 'Portfolio of Ben Van Laningham, full-stack developer transitioning into cybersecurity.',
}

export default function RootLayout({
  children, 
}:{
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`bg-background text-text-primary ${geistSans.variable} ${geistMono.variable} font-sans min-h-screen m-0 flex flex-col overflow-hidden`}>
        {/* Layout UI */}
        {/* Place Children where you want to render a page or nested layout */}
        <a href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-accent focus:text-surface focus:px-2 focus:py-1 focus:rounded-full"
        >
          Skip to main content
        </a>
        <Navbar></Navbar>
        <main className="grow" id="main-content">
          {children}
        </main>
        <Footer></Footer>
      </body>
    </html>
  )
}