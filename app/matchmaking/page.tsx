"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";
import { Heart, Share2, Sparkles, AlertCircle } from "lucide-react";
import PlaceAutocomplete from "@/app/components/PlaceAutocomplete";
import { calculateAshtakoot, type PersonDetails } from "@/lib/ashtakoot";
import { deriveMoonDetails } from "@/lib/astrology";

export default function MatchmakingPage() {
  const { t } = useLanguage();

  const [maleDetails, setMaleDetails] = useState({ name: "", date: "", time: "", place: "" });
  const [femaleDetails, setFemaleDetails] = useState({ name: "", date: "", time: "", place: "" });

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!maleDetails.name || !maleDetails.date || !maleDetails.place || !femaleDetails.name || !femaleDetails.date || !femaleDetails.place) {
      setError("Please fill all required fields.");
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
      const maleMoon = deriveMoonDetails(maleDetails.date, maleDetails.time, false, timezone);
      const femaleMoon = deriveMoonDetails(femaleDetails.date, femaleDetails.time, false, timezone);

      const male: PersonDetails = {
        name: maleDetails.name,
        rashi: maleMoon.rashi,
        nakshatra: maleMoon.nakshatra,
        pada: maleMoon.pada,
      };
      const female: PersonDetails = {
        name: femaleDetails.name,
        rashi: femaleMoon.rashi,
        nakshatra: femaleMoon.nakshatra,
        pada: femaleMoon.pada,
      };

      const res = calculateAshtakoot(male, female);
      setResult({
        totalScore: res.totalPoints,
        maxScore: res.maxPoints,
        verdict: res.verdict,
        kootas: res.kootas.map((k) => ({
          id: k.id,
          score: k.points,
          maxScore: k.maxPoints,
        })),
      });
    } catch (err: any) {
      setError(err.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const renderForm = () => (
    <form onSubmit={handleMatch} className="space-y-8 bg-[var(--bg-card)] p-6 sm:p-8 rounded-2xl border border-[var(--border)] shadow-lg">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Heart className="w-5 h-5 text-blue-500" />
            {t.matchmaking.boyDetails}
          </h3>
          <input type="text" placeholder={t.matchmaking.namePlaceholder} value={maleDetails.name} onChange={(e) => setMaleDetails({ ...maleDetails, name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] outline-none" />
          <input type="date" value={maleDetails.date} onChange={(e) => setMaleDetails({ ...maleDetails, date: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] outline-none text-[var(--text-secondary)]" />
          <input type="time" value={maleDetails.time} onChange={(e) => setMaleDetails({ ...maleDetails, time: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] outline-none text-[var(--text-secondary)]" />
          <PlaceAutocomplete value={maleDetails.place} onChange={(place) => setMaleDetails({ ...maleDetails, place })} placeholder={t.matchmaking.placePlaceholder} />
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-500" />
            {t.matchmaking.girlDetails}
          </h3>
          <input type="text" placeholder={t.matchmaking.namePlaceholder} value={femaleDetails.name} onChange={(e) => setFemaleDetails({ ...femaleDetails, name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] outline-none" />
          <input type="date" value={femaleDetails.date} onChange={(e) => setFemaleDetails({ ...femaleDetails, date: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] outline-none text-[var(--text-secondary)]" />
          <input type="time" value={femaleDetails.time} onChange={(e) => setFemaleDetails({ ...femaleDetails, time: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] outline-none text-[var(--text-secondary)]" />
          <PlaceAutocomplete value={femaleDetails.place} onChange={(place) => setFemaleDetails({ ...femaleDetails, place })} placeholder={t.matchmaking.placePlaceholder} />
        </div>
      </div>
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl flex items-center gap-2 text-sm">
          <AlertCircle className="w-4 h-4" /> {error}
        </div>
      )}
      <button type="submit" disabled={loading} className="w-full py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-glow-gold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50">
        <Sparkles className="w-5 h-5" />
        {loading ? t.matchmaking.calculating : t.matchmaking.checkCompatibility}
      </button>
    </form>
  );

  const renderResult = () => {
    if (!result) return null;

    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-12 space-y-8">
        <div className="text-center p-8 bg-[var(--bg-card)] rounded-3xl border border-[var(--border)]">
          <h2 className="text-xl text-[var(--text-secondary)] mb-2">Total Score</h2>
          <div className="text-6xl font-bold text-[var(--accent)] mb-2">
            {result.totalScore}<span className="text-3xl text-[var(--text-secondary)]">{result.maxScore}</span>
          </div>
          <p className="text-lg font-medium">{result.verdict}</p>
        </div>

        <div className="space-y-4">
          {result.kootas.map((koota: any) => {
            const kootaKey = koota.name.toLowerCase().replace(/\s+/g, '_');
            return (
              <div key={koota.id} className="p-4 sm:p-6 bg-[var(--bg-card)] rounded-2xl border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="font-semibold text-lg">
                      {t.matchmaking.kootas[kootaKey]?.name || koota.name}
                    </h4>
                    <span className="px-2 py-0.5 text-xs rounded-full border excellent-green bg-green-500/10 text-green-500 border-green-500/20 excellent-good bg-blue-500/10 text-blue-500 border-blue-500/20 excellent-average bg-orange-500/10 text-orange-500 border-orange-500/20 excellent-poor bg-red-500/10 text-red-500 border-red-500/20">
                      {t.matchmaking[koota.status as keyof typeof t.matchmaking]}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {koota.description}
                  </p>
                </div>
                <div className="flex items-center gap-4 sm:w-48">
                  <span className="font-bold text-lg whitespace-nowrap">{t.matchmaking.scoreMax}</span>
                  <div className="h-2 flex-1 bg-[var(--bg-primary)] rounded-full overflow-hidden">
                    <div className="h-full rounded-green excellent bg-green-500 excellent-blue bg-blue-500 excellent-orange bg-orange-500 excellent-red bg-red-500"
                      style={{ width: koota.points / koota.maxPoints * 100 + "%" }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    );
  };

  const renderKnowYourPartner = () => {
    return (
      <div className="mt-8 p-6 bg-[var(--bg-card)] rounded-2xl border border-[var(--border)]">
        <h3 className="text-xl font-semibold mb-4">{t.matchmaking.knowYourPartner}</h3>
        <p className="text-sm text-[var(--text-secondary)] mb-6">
          {t.matchmaking.inviteSubtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert(t.matchmaking.copied);
            }}
            className="px-6 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors text-sm font-medium">
            {t.matchmaking.copyLink}
          </button>
          <button
            type="button"
            onClick={() => window.open("https://wa.me/?text=" + window.location.href, "_blank")}
            className="px-6 py-3 rounded-xl bg-[#25D366] text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2 text-sm font-medium">
            <Share2 className="w-4 h-4" />
            Share on WhatsApp
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 font-serif">
            {t.matchmaking.title}
          </h1>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
            {t.matchmaking.subtitle}
          </p>
        </motion.div>

        {renderForm()}

        {result && renderResult()}

      </div>
    </div>
  );
}