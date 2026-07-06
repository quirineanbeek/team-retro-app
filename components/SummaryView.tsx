'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { CheckCircle, Edit, FileText } from 'lucide-react';

interface SummaryViewProps {
  title: string;
  accentColor: string;
  responses: any[];
  onEdit?: () => void;
  onContinue: () => void;
  renderSummary: (responses: any[]) => React.ReactNode;
  highlightedInsights?: string[];
}

export default function SummaryView({
  title,
  accentColor,
  responses,
  onEdit,
  onContinue,
  renderSummary,
  highlightedInsights = []
}: SummaryViewProps) {
  const [facilitatorNotes, setFacilitatorNotes] = useState('');

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-4"
          style={{
            background: `${accentColor}20`,
            border: `2px solid ${accentColor}`
          }}
        >
          <CheckCircle className="w-5 h-5" style={{ color: accentColor }} />
          <span className="font-bold" style={{ color: accentColor }}>
            {title} - Summary
          </span>
        </div>
        <h2
          className="text-3xl font-bold mb-2"
          style={{ color: AH_COLORS.foreground.primary }}
        >
          📋 Let's Review What We Discussed
        </h2>
        <p
          className="text-lg"
          style={{ color: AH_COLORS.foreground.secondary }}
        >
          Take a moment to review and align before moving forward
        </p>
      </motion.div>

      {/* Key Insights */}
      {highlightedInsights.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 rounded-2xl"
          style={{
            background: `linear-gradient(135deg, ${accentColor}15 0%, ${accentColor}05 100%)`,
            border: `2px solid ${accentColor}30`
          }}
        >
          <h3
            className="font-bold text-lg mb-4 flex items-center gap-2"
            style={{ color: accentColor }}
          >
            💡 Key Patterns & Insights
          </h3>
          <ul className="space-y-2">
            {highlightedInsights.map((insight, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    backgroundColor: accentColor,
                    color: AH_COLORS.foreground.inverse
                  }}
                >
                  <span className="text-sm font-bold">{index + 1}</span>
                </div>
                <span style={{ color: AH_COLORS.foreground.primary }}>
                  {insight}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* All Responses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl"
        style={{
          ...GLASS_STYLES.cardDark,
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)'
        }}
      >
        <h3
          className="font-bold text-lg mb-4 flex items-center gap-2"
          style={{ color: AH_COLORS.foreground.primary }}
        >
          <FileText className="w-5 h-5" style={{ color: accentColor }} />
          Complete Responses ({responses.length})
        </h3>
        {renderSummary(responses)}
      </motion.div>

      {/* Facilitator Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-6 rounded-2xl"
        style={{
          ...GLASS_STYLES.card,
          boxShadow: '0 4px 20px 0 rgba(0, 0, 0, 0.08)'
        }}
      >
        <label
          className="block font-semibold mb-3 flex items-center gap-2"
          style={{ color: AH_COLORS.foreground.primary }}
        >
          <Edit className="w-4 h-4" style={{ color: accentColor }} />
          Facilitator Notes (Optional)
        </label>
        <textarea
          value={facilitatorNotes}
          onChange={(e) => setFacilitatorNotes(e.target.value)}
          placeholder="Add any key takeaways, decisions, or notes for the team..."
          rows={4}
          className="w-full p-4 rounded-xl resize-none"
          style={{
            background: 'rgba(255,255,255,0.9)',
            color: AH_COLORS.foreground.primary,
            border: `2px solid ${AH_COLORS.border.default}`,
            outline: 'none'
          }}
        />
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-center justify-between"
      >
        {onEdit && (
          <button
            onClick={onEdit}
            className="px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
            style={{
              background: 'rgba(255,255,255,0.9)',
              color: AH_COLORS.foreground.primary,
              border: `2px solid ${AH_COLORS.border.default}`
            }}
          >
            <Edit className="w-4 h-4" />
            Edit Responses
          </button>
        )}

        <button
          onClick={onContinue}
          className="ml-auto px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2"
          style={{
            background: accentColor,
            color: AH_COLORS.foreground.inverse,
            boxShadow: `0 4px 20px ${accentColor}40`
          }}
        >
          Continue to Next Section
          <span className="text-xl">→</span>
        </button>
      </motion.div>
    </div>
  );
}
