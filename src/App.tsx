import { useState } from 'react'
import { Camera, Zap, Sun } from 'lucide-react'
import './App.css'

function App() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const photos = [
    {
      id: 1,
      src: '/images/coastal-interior-1.jpg',
      alt: 'Man in coastal interior with palm trees and ocean view',
      title: 'Coastal Vibes',
      description: 'Captured in a beachfront apartment with vintage 80s charm'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1551640649-7e4b9e5c9b5d?w=800&q=80',
      alt: 'Man standing on beach at sunset',
      title: 'Golden Hour',
      description: 'Beach portrait with that classic 80s sunset glow'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1543102097-e2d5e6f9b5e5?w=800&q=80',
      alt: 'Man in retro interior setting',
      title: 'Retro Interior',
      description: 'Vintage coastal architecture meets 80s style'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1562861039-ce2d5e6f9b5e?w=800&q=80',
      alt: 'Coastal lifestyle portrait',
      title: 'Beach Life',
      description: 'Living the coastal dream with 80s flair'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-400 via-purple-500 to-cyan-500">
      {/* Retro Grid Background */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-black bg-opacity-40 backdrop-blur-sm border-b-4 border-cyan-400">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-pink-500 to-purple-600 p-3 rounded-lg shadow-lg">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white tracking-wider" style={{
                  textShadow: '3px 3px 0px rgba(255, 0, 255, 0.5), 6px 6px 0px rgba(0, 255, 255, 0.5)'
                }}>
                  COASTAL VIBES '85
                </h1>
                <p className="text-cyan-300 text-sm tracking-widest">HYPER-REALISTIC PHOTOGRAPHY</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-yellow-400 p-2 rounded-full animate-pulse">
                <Sun className="w-6 h-6 text-orange-600" />
              </div>
              <div className="bg-pink-500 p-2 rounded-full animate-bounce">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="bg-black bg-opacity-60 backdrop-blur-md rounded-3xl p-8 border-4 border-pink-500 shadow-2xl max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold text-white mb-4" style={{
              textShadow: '2px 2px 0px #ff00ff, 4px 4px 0px #00ffff'
            }}>
              BRUSH UP BLONDE STYLE
            </h2>
            <p className="text-2xl text-cyan-300 mb-6 tracking-wide">
              Making Silly Faces Since 1985
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2 rounded-full font-bold text-sm tracking-wider shadow-lg">
                COASTAL INTERIOR
              </span>
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm tracking-wider shadow-lg">
                HYPER-REALISTIC
              </span>
              <span className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-6 py-2 rounded-full font-bold text-sm tracking-wider shadow-lg">
                MASTERPIECE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="relative z-10 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="group relative bg-black bg-opacity-70 backdrop-blur-md rounded-2xl overflow-hidden border-4 border-purple-500 hover:border-cyan-400 transition-all duration-300 shadow-2xl hover:shadow-pink-500/50 cursor-pointer transform hover:scale-105"
                onClick={() => setSelectedImage(photo.id)}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://placehold.co/800x600/ff00ff/ffffff?text=80s+Vibes';
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-2" style={{
                      textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                    }}>
                      {photo.title}
                    </h3>
                    <p className="text-cyan-300 text-sm">{photo.description}</p>
                  </div>
                </div>
                <div className="p-6 bg-gradient-to-r from-purple-900 to-pink-900">
                  <h3 className="text-xl font-bold text-white mb-2">{photo.title}</h3>
                  <p className="text-cyan-300 text-sm">{photo.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-black bg-opacity-70 backdrop-blur-md rounded-3xl p-8 border-4 border-cyan-400 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-8 text-center" style={{
              textShadow: '2px 2px 0px #ff00ff'
            }}>
              THE 80s EXPERIENCE
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-pink-600 to-purple-700 p-6 rounded-xl text-center">
                <Camera className="w-12 h-12 text-white mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Hyper-Realistic</h3>
                <p className="text-pink-200 text-sm">Professional quality photography with authentic 80s vibes</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-600 to-blue-700 p-6 rounded-xl text-center">
                <Sun className="w-12 h-12 text-white mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Coastal Interior</h3>
                <p className="text-cyan-200 text-sm">Beachfront settings with palm trees and ocean views</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-600 to-orange-700 p-6 rounded-xl text-center">
                <Zap className="w-12 h-12 text-white mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Silly Faces</h3>
                <p className="text-yellow-200 text-sm">Capturing the fun and carefree spirit of the 80s</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-black bg-opacity-60 backdrop-blur-sm border-t-4 border-pink-500 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white text-lg mb-2" style={{
            textShadow: '1px 1px 2px rgba(255, 0, 255, 0.5)'
          }}>
            © 1985 COASTAL VIBES PHOTOGRAPHY
          </p>
          <p className="text-cyan-300 text-sm tracking-widest">
            BRUSH UP BLONDE • MASTERPIECE • HYPER-REALISTIC
          </p>
        </div>
      </footer>

      {/* Modal for enlarged image */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full">
            <button
              className="absolute top-4 right-4 bg-pink-500 text-white px-4 py-2 rounded-full font-bold hover:bg-pink-600 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              CLOSE
            </button>
            <img
              src={photos.find(p => p.id === selectedImage)?.src}
              alt={photos.find(p => p.id === selectedImage)?.alt}
              className="w-full h-auto rounded-2xl border-4 border-cyan-400 shadow-2xl"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://placehold.co/1200x800/ff00ff/ffffff?text=80s+Vibes';
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default App
