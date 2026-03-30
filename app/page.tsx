'use client';

import { useState } from 'react';

const ACCENT = 'from-purple-500 to-purple-700';
const BG = 'bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900';
const ACCENT_TEXT = 'text-purple-400';
const ACCENT_BORDER = 'border-purple-500/30';
const ACCENT_BG = 'bg-purple-500/10';

interface FormState {
  projectType: string;
  application: string;
  priorities: string;
  location: string;
  budget: string;
}

export default function SustainableMaterialsPage() {
  const [form, setForm] = useState<FormState>({ projectType: '', application: '', priorities: '', location: '', budget: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are a sustainable building materials specialist. Recommend eco-friendly building materials for:

**Project Type:** ${form.projectType || 'Not specified'}
**Application Area:** ${form.application || 'Not specified'}
**Sustainability Priorities:** ${form.priorities || 'Not specified'}
**Project Location:** ${form.location || 'Not specified'}
**Budget Range:** ${form.budget || 'Not specified'}

Please provide:
1. Recommended materials for each application (flooring, insulation, framing, roofing, etc.)
2. Environmental ratings for each (LEED points, Embodied Carbon, Global Warming Potential)
3. Cost comparison vs. conventional alternatives
4. Local sourcing options and availability
5. Certifications to look for (FSC, Cradle to Cradle, Energy Star, etc.)
6. Durability and lifespan comparisons
7. Health/indoor air quality considerations
8. End-of-life/disposal considerations
9. Top brand recommendations per material category
10. Trade-offs to consider (cost vs. performance vs. environmental impact)

Format with clear markdown sections and comparison tables.`,
        }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      setOutput(data.result || 'No output generated.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <div className={`min-h-screen ${BG} text-gray-100`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className={`inline-block p-3 rounded-2xl ${ACCENT_BG} border ${ACCENT_BORDER} mb-4`}>
            <svg className={`w-10 h-10 ${ACCENT_TEXT}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Sustainable Materials Advisor</h1>
          <p className="text-gray-400 text-sm">Eco-friendly material recommendations with environmental ratings</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className={`rounded-xl p-6 ${ACCENT_BG} border ${ACCENT_BORDER} space-y-4`}>
            <h2 className={`font-semibold ${ACCENT_TEXT} text-sm uppercase tracking-wider`}>Project Details</h2>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Project Type</label>
              <select value={form.projectType} onChange={update('projectType')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-purple-500/60">
                <option value="">Select type...</option>
                {['New Construction', 'Renovation', 'Addition', 'Interior Remodel', 'Exterior Remodel', 'Commercial Build', 'Landscape/Hardscape'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Application Areas (what needs materials)</label>
              <textarea value={form.application} onChange={update('application')} rows={3} placeholder="e.g., All exterior framing, roofing, insulation, flooring, cabinetry, drywall, paint, countertops..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-purple-500/60 placeholder-gray-600 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Sustainability Priorities</label>
              <textarea value={form.priorities} onChange={update('priorities')} rows={2} placeholder="e.g., Low embodied carbon, non-toxic/health, recycled content, locally sourced, water conservation, biodiversity..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-purple-500/60 placeholder-gray-600 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Project Location</label>
              <input value={form.location} onChange={update('location')} placeholder="e.g., Portland, OR / Austin, TX / Denver, CO" className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-purple-500/60 placeholder-gray-600" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Budget Range</label>
              <select value={form.budget} onChange={update('budget')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-purple-500/60">
                <option value="">Select budget...</option>
                {['Budget-conscious (conventional +)', 'Moderate (10-20% above conventional)', 'Mid-Range (20-40% above)', 'Premium Sustainable (40-80% above)', 'Net-Zero / Passive House Level'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${loading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : `bg-gradient-to-r ${ACCENT} text-white hover:opacity-90 shadow-lg`}`}>
            {loading ? 'Researching Materials...' : 'Generate Material Recommendations'}
          </button>

          {error && <div className="rounded-lg p-4 bg-red-900/20 border border-red-500/30 text-red-400 text-sm">{error}</div>}

          {output && (
            <div className="rounded-xl border border-gray-700 bg-gray-900/80 p-6">
              <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
