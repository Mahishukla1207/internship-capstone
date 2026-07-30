import React from 'react';
import type { AudiencePreset } from '../../types';
import { useApp } from '../../context/AppContext';
import { Users, Eye, Sparkles, HelpCircle, FileCode } from 'lucide-react';

interface PresetOption {
  id: AudiencePreset;
  label: string;
  description: string;
  icon: React.ReactNode;
}

const AUDIENCE_OPTIONS: PresetOption[] = [
  { id: 'general', label: 'General Public (Grade 6)', description: 'Target plain English reading level for wide accessibility.', icon: <Users size={14} /> },
  { id: 'dyslexic', label: 'Dyslexia Friendly', description: 'Bullet-ready, clear typography hierarchy, zero ambiguous phrasing.', icon: <Eye size={14} /> },
  { id: 'non-native', label: 'Non-Native Speakers', description: 'Simple vocabulary, clear direct syntax, zero idiom ambiguity.', icon: <Sparkles size={14} /> },
  { id: 'executive', label: 'Executive Brief', description: 'Concise, high-impact summary statements for quick decision making.', icon: <HelpCircle size={14} /> },
  { id: 'technical', label: 'Dev & API Error', description: 'Empathetic technical error messages with actionable recovery steps.', icon: <FileCode size={14} /> },
];

export const OptionsSelector: React.FC = () => {
  const { audience, setAudience } = useApp();

  return (
    <div className="flex flex-col gap-2">
      <label className="metric-label" id="audience-selector-label">
        Target Audience & Cognitive Tone
      </label>
      <div
        className="preset-pills-container"
        role="radiogroup"
        aria-labelledby="audience-selector-label"
      >
        {AUDIENCE_OPTIONS.map((opt) => {
          const isSelected = audience === opt.id;
          return (
            <button
              key={opt.id}
              role="radio"
              aria-checked={isSelected}
              className={`pill-btn ${isSelected ? 'active' : ''}`}
              onClick={() => setAudience(opt.id)}
              title={opt.description}
            >
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
