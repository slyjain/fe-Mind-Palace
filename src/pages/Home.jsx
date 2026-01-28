import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Hero3D from '../components/sections/Hero3D'
import Features3D from '../components/sections/Features3D'
import KnowledgeHierarchy3D from '../components/sections/KnowledgeHierarchy3D'
import UseCases3D from '../components/sections/UseCases3D'
import CTA3D from '../components/sections/CTA3D'

const Home = () => {
  return (
    <div 
      className="min-h-screen w-full"
      style={{ 
        background: '#0a0a1a',
        overflowX: 'hidden',
      }}
    >
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="w-full">
        {/* Hero Section */}
        <Hero3D />

        {/* Features Section */}
        <Features3D />

        {/* Knowledge Hierarchy */}
        <KnowledgeHierarchy3D />

        {/* Use Cases */}
        <UseCases3D />

        {/* Final CTA */}
        <CTA3D />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Home
