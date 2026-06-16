import { Link } from 'react-router-dom'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-ink py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="font-mono text-xs uppercase tracking-widest text-primary hover:text-primary-light transition-colors mb-12 inline-block">
          ← Back to Home
        </Link>
        <h1 className="font-display text-4xl font-bold mb-8">Privacy Policy</h1>
        <div className="prose prose-invert max-w-none space-y-6 text-muted leading-relaxed">
          <p>Warhorse Boxing Gym ("we," "us," or "our") is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-8">Information We Collect</h2>
          <p>We collect information you provide directly to us when you fill out our contact form, including your name, email address, phone number, and any messages you send us.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-8">How We Use Your Information</h2>
          <p>We use the information we collect to respond to your inquiries, provide information about our services, and communicate with you about your membership or training sessions.</p>
          <h2 className="font-display text-xl font-semibold text-ink mt-8">Contact Us</h2>
          <p>If you have questions about this privacy policy, contact us at info@warhorseboxing.com.</p>
        </div>
      </div>
    </div>
  )
}
