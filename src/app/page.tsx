export default function GSTAIAssistantLandingPage() {
  const features = [
    {
      title: 'NIL GST Filing Assistant',
      description: 'Simple guided flow to help users file NIL GST returns easily.',
    },
    {
      title: 'AI GST Chatbot',
      description: 'Ask GST, tax, ecommerce, and invoice questions in Hinglish.',
    },
    {
      title: 'Profit Calculator',
      description: 'Calculate ecommerce profits including commission and GST.',
    },
    {
      title: 'Invoice Generator',
      description: 'Create GST invoices instantly with PDF download support.',
    },
  ];

  const pricing = [
    {
      name: 'Free',
      price: '₹0',
      features: ['GST reminders', 'Basic AI chatbot', 'Due date tracking'],
    },
    {
      name: 'Pro',
      price: '₹299/mo',
      features: ['Invoice generator', 'Advanced AI help', 'Profit calculator'],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      <nav className="flex items-center justify-between px-8 py-6 border-b">
        <h1 className="text-2xl font-bold">GSTEasy AI</h1>
        <div className="flex gap-4">
          <button className="px-4 py-2 rounded-2xl border">Login</button>
          <button className="px-4 py-2 rounded-2xl bg-black text-white">
            Start Free
          </button>
        </div>
      </nav>

      <section className="px-8 py-24 text-center max-w-5xl mx-auto">
        <div className="inline-block px-4 py-2 rounded-full border mb-6 text-sm">
          AI-Powered GST & Tax Assistant
        </div>

        <h2 className="text-5xl font-bold leading-tight mb-6">
          GST Filing Made Simple for Indian Businesses
        </h2>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          File NIL GST returns, calculate ecommerce profits, generate invoices,
          and get AI tax help — all from one simple dashboard.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <button className="px-6 py-3 rounded-2xl bg-black text-white text-lg">
            Start Free
          </button>

          <button className="px-6 py-3 rounded-2xl border text-lg">
            Watch Demo
          </button>
        </div>
      </section>

      <section className="px-8 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">
            Everything Small Businesses Need
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 shadow-sm border"
              >
                <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 py-20 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-4xl font-bold mb-6">
              Built for Ecommerce Sellers & Freelancers
            </h3>

            <div className="space-y-4 text-lg text-gray-700">
              <p>✔ Meesho & Amazon profit tracking</p>
              <p>✔ GST reminders before penalties</p>
              <p>✔ AI-powered tax explanations in Hinglish</p>
              <p>✔ Beginner-friendly dashboard</p>
            </div>
          </div>

          <div className="bg-black text-white rounded-3xl p-8">
            <h4 className="text-2xl font-bold mb-6">AI GST Assistant</h4>

            <div className="space-y-4">
              <div className="bg-white/10 rounded-2xl p-4">
                What is NIL GST return?
              </div>

              <div className="bg-green-500 text-black rounded-2xl p-4">
                NIL GST return means you had no sales and no purchases during
                the filing period.
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                Can I use a different pickup address?
              </div>

              <div className="bg-green-500 text-black rounded-2xl p-4">
                Yes, ecommerce platforms can allow different pickup locations
                depending on GST registration setup.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-12">Simple Pricing</h3>

          <div className="grid md:grid-cols-2 gap-8">
            {pricing.map((plan, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl border p-8 shadow-sm"
              >
                <h4 className="text-2xl font-bold mb-4">{plan.name}</h4>
                <div className="text-5xl font-bold mb-6">{plan.price}</div>

                <div className="space-y-3 mb-8 text-left">
                  {plan.features.map((feature, idx) => (
                    <div key={idx}>✔ {feature}</div>
                  ))}
                </div>

                <button className="w-full py-3 rounded-2xl bg-black text-white">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 py-24 text-center max-w-4xl mx-auto">
        <h3 className="text-4xl font-bold mb-6">
          Start Building Your Business Smarter
        </h3>

        <p className="text-lg text-gray-600 mb-8">
          Join Indian businesses using AI to simplify GST, taxes, invoices, and
          ecommerce operations.
        </p>

        <button className="px-8 py-4 rounded-2xl bg-black text-white text-lg">
          Launch Free Dashboard
        </button>
      </section>

      <footer className="border-t px-8 py-8 text-center text-gray-500">
        © 2026 GSTEasy AI — Built for Indian Small Businesses
      </footer>
    </div>
  );
}

