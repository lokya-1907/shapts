import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { symptomCheck } from '../../api/patient';

const AIChatWidget = () => {
  const [symptom, setSymptom] = useState('');
  const [suggestions, setSuggestions] = useState<{ diagnosis: string; confidence: number }[]>([]);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!symptom) return;
    setLoading(true);
    const data = await symptomCheck(symptom.split(',').map((s) => s.trim()));
    setSuggestions(data);
    setLoading(false);
  };

  return (
    <div className="card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">AI Symptom Checker</p>
          <p className="text-xl font-semibold">Ask SHAPTS AI</p>
        </div>
      </div>
      <textarea
        className="w-full rounded-lg border border-slate-200 p-3 text-sm"
        placeholder="Describe your symptoms separated by commas..."
        value={symptom}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setSymptom(e.target.value)}
      />
      <button className="btn-primary w-full" onClick={handleAnalyze} disabled={loading}>
        {loading ? 'Analyzing...' : 'Analyze symptoms'}
      </button>
      <ul className="space-y-2 text-sm text-slate-600">
        {suggestions.map((item) => (
          <li key={item.diagnosis} className="flex justify-between">
            <span>{item.diagnosis}</span>
            <span>{Math.round(item.confidence * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AIChatWidget;

