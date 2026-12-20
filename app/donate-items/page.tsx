import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ItemDonationForm } from '@/components/ItemDonationForm'

export const metadata = {
  title: 'Donate Items - DonateBridge',
  description: 'Donate physical items like clothing, books, medical supplies, and more to verified NGO campaigns.',
}

export default function DonateItemsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-primary/5 via-transparent to-transparent px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-3xl mx-auto mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">Donate Items</h1>
          <p className="text-base sm:text-lg leading-relaxed text-foreground/65">
            Share physical items that can directly help those in need. From clothing to educational materials, your donations make a real difference.
          </p>
        </div>
        <ItemDonationForm />
      </main>
      <Footer />
    </div>
  )
}
