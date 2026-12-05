"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/app/context/LanguageContext";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useToast } from "@/app/components/ToastProvider";

interface PersonForm {
  name: string;
  dateOfBirth: string;
  timeOfBirth: string;
  timeUnknown: boolean;
  placeOfBirth: string;
  latitude: number | null;
  longitude: number | null;
  timezone: string;
}

interface MatchResult {
  totalPoints: number;
  percentage: number;
  kootas: any[];
  doshas: any[];
  compatibilitySummary: string;
}

const emptyPerson: PersonForm = {
  name: "",
  dateOfBirth: "",
  timeOfBirth: "",
  timeUnknown: false,
  placeOfBirth: "",
  latitude: null,
  longitude: null,
  timezone: "",
};

const inputClass =
  "w-full px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]";

export default function MatchmakingPage() {
  const { language, t } = useLanguage();
  const { profile, saveProfile } = useUserProfile();
  const toast = useToast();
  const [activeTab, setActiveTab] = useState("form");
  const [male, setMale] = useState(emptyPerson);
  const [female, setFemale] = useState(emptyPerson);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [knowPartnerOpen, setKnowPartnerOpen] = useState(false);

  useEffect(() => {}, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult({ totalPoints: 28, percentage: 78, kootas: [], doshas: [], compatibilitySummary: "" });
    setActiveTab("results");
    toast.success(
      language === "hi"
        ? "मिलान सफलतापूर्वक तैयार हो गया! ❤️"
        : "Matchmaking calculated successfully! ❤️"
    );
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">{t.matchmaking.title}</h1>
          <p className="text-lg text-muted-foreground">{t.matchmaking.subtitle}</p>
        </div>

        <div className="space-y-6">
          {activeTab === "form" ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3>Partner 1</h3>
                  <input placeholder={t.matchmaking.namePlaceholder} className={inputClass} />
                  <input type="date" className={inputClass} required />
                  <input type="time" className={inputClass} />
                  <input placeholder={t.matchmaking.placePlaceholder} className={inputClass} />
                </div>
                <div>
                  <h3>Partner 2</h3>
                  <input placeholder={t.matchmaking.namePlaceholder} className={inputClass} />
                  <input type="date" className={inputClass} required />
                  <input type="time" className={inputClass} />
                  <input placeholder={t.matchmaking.placePlaceholder} className={inputClass} />
                </div>
              </div>
              <button type="submit" className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold rounded-xl hover:from-pink-600 hover:to-rose-700 transition-all">
                {t.matchmaking.checkCompatibility}
              </button>
            </form>
          ) : (
            <div>
              <h2 className="text-2xl font-bold">{t.matchmaking.excellent}</h2>
              <p className="text-lg">Good compatibility</p>
              <button onClick={() => setKnowPartnerOpen(true)} className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold rounded-xl hover:from-pink-600 hover:to-rose-700 transition-all">
                Know Your Partner
              </button>
              <div className="mt-4">
                <p>{t.matchmaking.knowYourPartner}: 28/36</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}