import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { MoneyDonationForm } from '@/components/MoneyDonationForm'

export const metadata = {
  title: 'Donate Money - DonateBridge',
  description: 'Make a monetary donation to support verified NGO campaigns for education, health, disaster relief, food security, and water access.',
}

export default function DonateMoneyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-primary/5 via-transparent to-transparent px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-3xl mx-auto mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">Donate Money</h1>
          <p className="text-base sm:text-lg leading-relaxed text-foreground/65">
            Every donation directly supports verified campaigns making real impact. Choose your cause and donation amount.
          </p>
        </div>
        <MoneyDonationForm />
      </main>
      <Footer />
    </div>
  )
}
