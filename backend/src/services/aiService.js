const symptomMatrix = {
  fever: ['Flu', 'Viral infection', 'COVID-19'],
  cough: ['Bronchitis', 'Asthma', 'COVID-19'],
  headache: ['Migraine', 'Stress', 'Dehydration']
};

export const inferSymptoms = (symptoms = []) => {
  const suggestions = new Map();
  symptoms.forEach((symptom) => {
    const key = symptom.toLowerCase();
    const matches = symptomMatrix[key] || ['Consult a doctor for further diagnosis'];
    matches.forEach((diagnosis) => {
      suggestions.set(diagnosis, (suggestions.get(diagnosis) || 0) + 1);
    });
  });
  return Array.from(suggestions.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([diagnosis, score]) => ({ diagnosis, confidence: score / symptoms.length }));
};

export default { inferSymptoms };

