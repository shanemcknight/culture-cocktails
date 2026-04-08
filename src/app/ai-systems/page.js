import Link from 'next/link';

export const metadata = {
  title: 'AI Systems',
  description: 'An AI Operating System built to run your business. Meet the 10-agent team powering Culture Cocktails — from content and sales to operations and finance.',
};

export default function AiSystemsPage() {
  const agents = [
    {
      icon: '🧠',
      title: 'Chief of Staff',
      role: 'Command Center',
      desc: 'Routes every request, coordinates all agents, and makes sure nothing falls through the cracks. The brain of the operation.',
    },
    {
      icon: '📈',
      title: 'Growth Director',
      role: 'Revenue & Acquisition',
      desc: 'Owns top-of-funnel strategy — ad angles, channel mix, and growth experiments. Always looking for the next lever to pull.',
    },
    {
      icon: '✍️',
      title: 'Content & Brand Engine',
      role: 'Content Production',
      desc: 'Produces blog posts, recipes, social copy, and brand assets at scale. 118 recipe posts in a single day — verified.',
    },
    {
      icon: '🤝',
      title: 'Sales & Partnerships',
      role: 'B2B & Wholesale',
      desc: 'Researches leads, drafts outreach, tracks follow-ups, and writes pitch decks. Keeps the pipeline moving without headcount.',
    },
    {
      icon: '🛒',
      title: 'Ecommerce Specialist',
      role: 'DTC & Conversion',
      desc: 'Manages Shopify, optimizes PDPs, monitors cart metrics, and flags conversion gaps before they become problems.',
    },
    {
      icon: '⚙️',
      title: 'Operations Manager',
      role: 'Logistics & Fulfillment',
      desc: 'Tracks inventory, vendor timelines, and fulfillment workflows. Surfaces problems early so nothing ships late.',
    },
    {
      icon: '🧪',
      title: 'Product Developer',
      role: 'R&D & Formulation',
      desc: 'Handles formulation notes, spec sheets, and regulatory documentation. Keeps R&D organized and moving.',
    },
    {
      icon: '💰',
      title: 'Finance Analyst',
      role: 'Forecasting & Reporting',
      desc: 'Builds financial models, monitors cash flow, and delivers weekly P&L summaries. No CPA required for the basics.',
    },
    {
      icon: '🔧',
      title: 'Systems Architect',
      role: 'Automation & Infrastructure',
      desc: 'Designs and maintains the automation stack — Zapier flows, API integrations, database pipelines, and this very site.',
    },
    {
      icon: '📦',
      title: 'Amazon Specialist',
      role: 'Marketplace',
      desc: 'Manages listings, A+ content, keyword strategy, and ad campaigns on Amazon. Keeps the channel optimized and compliant.',
    },
  ];

  const proofOfWork = [
    {
      stat: '12 min',
      label: 'Blog Post',
      desc: 'A fully SEO-optimized, on-brand blog post — researched, written, and published — in under 12 minutes. No writer, no editor, no agency.',
    },
    {
      stat: '118',
      label: 'Recipe Posts in 1 Day',
      desc: 'The Content Engine generated 118 recipe blog posts in a single day. Custom copy, metadata, images, and Shopify publish. Done.',
    },
    {
      stat: '3-in-1',
      label: 'HubSpot + QuickBooks + Forms',
      desc: 'A single intake form now auto-creates a HubSpot contact, logs a QuickBooks estimate, and fires a Slack alert. Zero manual entry.',
    },
    {
      stat: '21',
      label: 'Live Email Flows',
      desc: 'Full email marketing infrastructure built from scratch — automated flows, behavioral triggers, audience segmentation, and custom HTML templates for both DTC and B2B audiences. Each with distinct voice, design, and conversion paths.',
    },
    {
      stat: '3',
      label: 'Campaigns Launched in One Morning',
      desc: 'Named partner campaign, DTC win-back sequence, and B2B wholesale reactivation — all three built, loaded into Klaviyo, segmented, and set live in a single working session.',
    },
    {
      stat: '90-day',
      label: 'Revenue Growth Plan',
      desc: 'Market analysis, channel-by-channel revenue modeling, social media content calendar across four platforms, and a fully prioritized action plan — built collaboratively in real-time and delivered the same session it was requested.',
    },
  ];

  const integrations = [
    'Shopify', 'HubSpot', 'QuickBooks', 'Slack', 'Zapier', 'Klaviyo',
    'Google Analytics 4', 'Amazon SP-API', 'Meta Ads', 'Google Ads',
    'Notion', 'Airtable', 'OpenAI', 'Anthropic Claude', 'GitHub',
  ];

  return (
    <>
      {/* HERO */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 pb-20" style={{ paddingTop: '140px' }}>
        <p className="fade-up text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-blue mb-4">AI Operating System</p>
        <h1 className="fade-up text-4xl md:text-6xl font-bold text-black tracking-tight mb-6 max-w-[820px]">
          Your Business,<br />Run by AI.
        </h1>
        <p className="fade-up max-w-[640px] text-gray-text leading-relaxed text-lg mb-10">
          Meet the AI Chief of Staff system built to run Culture Cocktails — and available to run yours. Ten specialized agents, one command center, zero extra headcount.
        </p>

        {/* Stat chips */}
        <div className="fade-up flex flex-wrap gap-3 mb-12">
          {[
            '24/7 Always On',
            '10 AI Agents',
            '118 Posts Built in 1 Day',
            '$0 Extra Headcount',
          ].map((chip, i) => (
            <span
              key={i}
              className="bg-white border border-black/10 rounded-full px-5 py-2 text-[0.82rem] font-semibold text-black shadow-sm"
            >
              {chip}
            </span>
          ))}
        </div>

        <div className="fade-up">
          <a
            href="mailto:shane@culturecocktails.co"
            className="bg-blue text-white px-8 py-3.5 rounded-md font-semibold text-[0.9rem] hover:bg-blue-dark transition-colors inline-block"
          >
            Inquire About AI Systems
          </a>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-black py-20 px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <p className="fade-up text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-blue mb-4">How It Works</p>
          <h2 className="fade-up text-3xl md:text-4xl font-medium tracking-tight text-white mb-12">
            One conversation. Ten agents working.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', icon: '💬', label: 'You Talk', desc: 'You send a message in plain language — a task, a question, a goal.' },
              { step: '02', icon: '🧠', label: 'Chief Routes', desc: 'The Chief of Staff interprets the request and delegates to the right specialist.' },
              { step: '03', icon: '⚡', label: 'Agents Execute', desc: 'Specialist agents handle research, writing, analysis, or automation in parallel.' },
              { step: '04', icon: '✅', label: 'Results Delivered', desc: 'Finished output lands in Slack — drafted, formatted, and ready to ship.' },
            ].map((item, i) => (
              <div key={i} className="fade-up bg-white/5 border border-white/10 rounded-2xl p-8">
                <p className="text-[0.72rem] font-bold tracking-[0.2em] text-blue mb-3">{item.step}</p>
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-white font-semibold text-base mb-2">{item.label}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AGENT TEAM */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <p className="fade-up text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-blue mb-4">The Team</p>
        <h2 className="fade-up text-3xl md:text-4xl font-medium tracking-tight mb-4">10 agents. Every function covered.</h2>
        <p className="fade-up max-w-[640px] text-gray-text leading-relaxed mb-12">
          Each agent is a specialist with a defined role, a curated toolset, and clear authority. The Chief of Staff orchestrates them all.
        </p>

        {/* Chief of Staff featured card */}
        <div className="fade-up bg-blue rounded-2xl p-10 mb-8 text-white">
          <div className="flex items-start gap-6">
            <div className="text-5xl">🧠</div>
            <div>
              <p className="text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-white/60 mb-1">Command Center</p>
              <h3 className="text-2xl font-bold mb-3">Chief of Staff</h3>
              <p className="text-white/80 leading-relaxed max-w-[600px]">
                The nerve center of the entire operation. Routes every request, coordinates all agents, maintains business context, and ensures nothing falls through the cracks. The Chief of Staff is the single intelligence layer between you and every function of the business.
              </p>
            </div>
          </div>
        </div>

        {/* Specialist grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.slice(1).map((agent, i) => (
            <div key={i} className="fade-up p-8 bg-white rounded-xl border border-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="text-3xl mb-4">{agent.icon}</div>
              <p className="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-blue mb-1">{agent.role}</p>
              <h3 className="text-base font-semibold mb-2">{agent.title}</h3>
              <p className="text-sm text-gray-text leading-relaxed">{agent.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROOF OF WORK */}
      <section className="bg-white py-20 md:py-28 px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <p className="fade-up text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-blue mb-4">Proof of Work</p>
          <h2 className="fade-up text-3xl md:text-4xl font-medium tracking-tight mb-12">Not a demo. Already running.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {proofOfWork.map((item, i) => (
              <div key={i} className="fade-up bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <p className="text-5xl font-bold text-blue tracking-tight mb-1">{item.stat}</p>
                <p className="text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-black/40 mb-4">{item.label}</p>
                <p className="text-sm text-gray-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HARDWARE */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <p className="fade-up text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-blue mb-4">Infrastructure</p>
        <h2 className="fade-up text-3xl md:text-4xl font-medium tracking-tight mb-4">The hardware behind the agents.</h2>
        <p className="fade-up max-w-[640px] text-gray-text leading-relaxed mb-12">
          The entire AI stack runs on dedicated hardware — always on, locally hosted where it matters, and connected to every business system.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: '🖥️',
              title: 'Mac Mini M4 Pro',
              desc: 'The always-on command server. Runs the OpenClaw agent runtime 24/7, handles local model inference, and powers every automated workflow.',
            },
            {
              icon: '📊',
              title: 'Dashboard App',
              desc: 'A native macOS and iOS companion that gives real-time visibility into every agent, running task, and system status — from anywhere.',
            },
            {
              icon: '💬',
              title: 'Slack',
              desc: 'The interface. Every agent communicates through Slack — delivering results, asking clarifying questions, and staying out of the way until needed.',
            },
          ].map((item, i) => (
            <div key={i} className="fade-up p-8 bg-white rounded-xl border border-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="text-4xl mb-5">{item.icon}</div>
              <h3 className="text-base font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-text leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section className="bg-black py-20 px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <p className="fade-up text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-blue mb-4">Integrations</p>
          <h2 className="fade-up text-3xl md:text-4xl font-medium tracking-tight text-white mb-10">Connects to your existing stack.</h2>
          <div className="flex flex-wrap gap-3">
            {integrations.map((tool, i) => (
              <span
                key={i}
                className="fade-up bg-white/10 border border-white/10 rounded-full px-5 py-2.5 text-[0.82rem] font-medium text-white/80"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 md:py-28 px-6 md:px-10 text-center">
        <p className="fade-up text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-blue mb-4">Get the System</p>
        <h2 className="fade-up text-3xl md:text-4xl font-medium tracking-tight mb-6">Ready to run your business on AI?</h2>
        <p className="fade-up max-w-[560px] mx-auto text-gray-text leading-relaxed mb-8">
          This system was built for Culture Cocktails and can be adapted for your business. Reach out to talk through what an AI Operating System would look like for your team.
        </p>
        <div className="fade-up">
          <a
            href="mailto:shane@culturecocktails.co"
            className="bg-blue text-white px-10 py-4 rounded-md font-semibold text-[0.9rem] hover:bg-blue-dark transition-colors inline-block"
          >
            Let&apos;s Talk AI Systems
          </a>
        </div>
        <p className="fade-up mt-4 text-sm text-gray-text">shane@culturecocktails.co</p>
      </section>
    </>
  );
}
