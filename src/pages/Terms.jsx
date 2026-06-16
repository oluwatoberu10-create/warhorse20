import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-ink py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="font-mono text-xs uppercase tracking-widest text-primary hover:text-primary-light transition-colors mb-12 inline-block">
          ← Back to Home
        </Link>
        <h1 className="font-display text-4xl font-bold mb-8">Terms of Service</h1>
        <div className="prose prose-invert max-w-none space-y-6 text-muted leading-relaxed">
          <p>By accessing and using the Warhorse Boxing Gym website and services, you accept and agree to be bound by the terms and provisions of this agreement.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-8">Membership</h2>
          <p>Membership fees are non-refundable. Members must adhere to gym rules and conduct themselves in a respectful manner at all times.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-8">Liability</h2>
          <p>Boxing is a contact sport with inherent risks. By training at Warhorse Boxing Gym, you acknowledge these risks and agree not to hold the gym liable for injuries sustained during training.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-8">Contact Us</h2>
          <p>Questions about these terms should be directed to info@warhorseboxing.com.</p>
        </div>
      </div>
    </div>
  )
}
