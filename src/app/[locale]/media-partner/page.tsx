import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function MediaPartner() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-3xl font-medium mb-6 text-gray-800">Media Partner</h1>
        <div className="prose max-w-3xl">
          <p className="text-gray-600">
            For partnership opportunities, please visit{' '}
            <a 
              href="https://videotoframes.com/media-partner" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              https://videotoframes.com/media-partner
            </a>
          </p>
        </div>
      </div>
      <Footer />
    </main>
  )
}
