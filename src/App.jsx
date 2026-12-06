import React, { useEffect } from 'react'
import { Routes, Route, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Capacitor } from '@capacitor/core'
import { App as CapApp } from '@capacitor/app'
import useSmoothScroll from './hooks/useSmoothScroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Courses from './pages/Courses'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import Impressum from './pages/Impressum'
import ChatWidget from './components/ChatWidget'
import MinijobRechner from './tools/minijob-rechner/MinijobRechner'

// Head and Canonical Tag Manager for client-side routing
function RouteHeadManager() {
  const location = useLocation()

  useEffect(() => {
    const pathname = location.pathname
    // Do not override if on minijob / ratgeber routes (handled with rich dynamic metadata in MinijobRechner)
    if (pathname.startsWith('/de/minijob-rechner') || pathname.startsWith('/ratgeber')) {
      return
    }

    const cleanPath = pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname
    const fullCanonical = cleanPath === '/' || cleanPath === '/index.html' ? 'https://msynthos.online/' : `https://msynthos.online${cleanPath}`

    // Update or create single canonical tag strictly self-referencing this route
    const canonicals = document.querySelectorAll('link[rel="canonical"]')
    let canonical = canonicals[0]
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', fullCanonical)
    if (canonicals.length > 1) {
      for (let i = 1; i < canonicals.length; i++) {
        canonicals[i].remove()
      }
    }

    const setMeta = (nameOrProp, attr, value) => {
      let el = document.querySelector(`meta[${nameOrProp}="${attr}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(nameOrProp, attr)
        document.head.appendChild(el)
      }
      el.setAttribute('content', value)
    }

    if (cleanPath === '/' || cleanPath === '/index.html') {
      document.title = 'Msynthos | Full-Service Digital Agency & Tech Solutions'
      document.documentElement.lang = 'en'
      setMeta('name', 'description', 'Msynthos is a premier full-service digital agency delivering custom website development, web applications, autonomous AI agents, graphic design, AI/3D ad making, and social media marketing.')
      setMeta('property', 'og:title', 'Msynthos | Full-Service Digital Agency & Tech Solutions')
      setMeta('property', 'og:url', 'https://msynthos.online/')
    } else if (cleanPath === '/services') {
      document.title = 'Our Services | Full-Service Digital Agency - Msynthos'
      document.documentElement.lang = 'en'
      setMeta('name', 'description', 'Explore professional digital services by Msynthos: Custom Website Development, Web Applications, AI Agent Systems, Graphic Design, 3D Commercials, and Digital Marketing.')
      setMeta('property', 'og:title', 'Our Services | Full-Service Digital Agency - Msynthos')
      setMeta('property', 'og:url', fullCanonical)
    } else if (cleanPath === '/courses') {
      document.title = 'Skills Academy & Courses | Practical Tech Training - Msynthos'
      document.documentElement.lang = 'en'
      setMeta('name', 'description', 'Master modern tech skills: AI Agents, Full-Stack Web Development, 3D Commercials, and Digital Marketing with hands-on practical courses by Msynthos.')
      setMeta('property', 'og:title', 'Skills Academy & Courses | Practical Tech Training - Msynthos')
      setMeta('property', 'og:url', fullCanonical)
    } else if (cleanPath === '/about') {
      document.title = 'About Us | Full-Service Digital Agency - Msynthos'
      document.documentElement.lang = 'en'
      setMeta('name', 'description', 'Learn about Msynthos: Our mission, engineering excellence, creative capabilities, and how we build digital solutions for a smarter world.')
      setMeta('property', 'og:title', 'About Us | Full-Service Digital Agency - Msynthos')
      setMeta('property', 'og:url', fullCanonical)
    } else if (cleanPath === '/contact') {
      document.title = 'Contact Us | Msynthos Digital Agency'
      document.documentElement.lang = 'en'
      setMeta('name', 'description', 'Get in touch with Msynthos for web engineering, AI automation, and digital agency services. Request a consultation or project quote.')
      setMeta('property', 'og:title', 'Contact Us | Msynthos Digital Agency')
      setMeta('property', 'og:url', fullCanonical)
    } else if (cleanPath === '/privacy-policy' || cleanPath === '/privacy') {
      document.title = 'Privacy Policy | Msynthos'
      document.documentElement.lang = 'en'
      setMeta('name', 'description', 'Privacy Policy for Msynthos. Detailed information on GDPR compliance, Google AdSense cookies, client-side data privacy, and user rights.')
      setMeta('property', 'og:title', 'Privacy Policy | Msynthos')
      setMeta('property', 'og:url', 'https://msynthos.online/privacy-policy')
    } else if (cleanPath === '/terms' || cleanPath === '/terms-of-service') {
      document.title = 'Terms of Service | Msynthos'
      document.documentElement.lang = 'en'
      setMeta('name', 'description', 'Terms of Service for Msynthos digital services, software products, and free online calculation tools.')
      setMeta('property', 'og:title', 'Terms of Service | Msynthos')
      setMeta('property', 'og:url', 'https://msynthos.online/terms')
    } else if (cleanPath === '/impressum') {
      document.title = 'Impressum / Legal Notice | Msynthos'
      document.documentElement.lang = 'de'
      setMeta('name', 'description', 'Angaben gemäß § 5 TMG und § 18 MStV für Msynthos. Kontaktdaten, Vertretungsberechtigte und rechtliche Hinweise.')
      setMeta('property', 'og:title', 'Impressum / Legal Notice | Msynthos')
      setMeta('property', 'og:url', 'https://msynthos.online/impressum')
    }
  }, [location.pathname])

  return null
}

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Contact />
    </main>
  )
}

// Layout wrapper for main website pages (renders global Navbar, Footer, and ChatWidget)
function MainSiteLayout() {
  return (
    <div className="bg-bg-dark text-gray-300 min-h-screen overflow-x-hidden selection:bg-accent/30 selection:text-white">
      <Navbar />
      <Outlet />
      <Footer />
      <ChatWidget />
    </div>
  )
}

function App() {
  // Initialize Lenis smooth scroll and GSAP integration
  useSmoothScroll()
  const navigate = useNavigate()

  // Handle Android hardware back button cleanly via Capacitor App plugin
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return

    let removed = false
    let listenerHandle = null

    CapApp.addListener('backButton', ({ canGoBack }) => {
      if (canGoBack) {
        window.history.back()
      } else if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
        navigate('/')
      } else {
        CapApp.exitApp()
      }
    }).then((handle) => {
      if (removed) {
        handle.remove()
      } else {
        listenerHandle = handle
      }
    })

    return () => {
      removed = true
      if (listenerHandle) {
        listenerHandle.remove()
      }
    }
  }, [navigate])

  return (
    <>
      <RouteHeadManager />
      <Routes>
        {/* 1. Standalone isolated German utility tool & SEO blog article routes */}
        <Route path="/de/minijob-rechner" element={<MinijobRechner />} />
        <Route path="/de/minijob-rechner/:slug" element={<MinijobRechner />} />
        <Route path="/ratgeber/:slug" element={<MinijobRechner />} />

        {/* 2. Main website layout routes (renders main site layout with Navbar, Footer & ChatWidget) */}
        <Route element={<MainSiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/impressum" element={<Impressum />} />
          {/* Wildcard catch-all fallback */}
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App

