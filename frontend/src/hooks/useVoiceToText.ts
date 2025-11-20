import { useEffect, useState } from 'react';

const SpeechRecognition =
  typeof window !== 'undefined'
    ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    : null;

export const useVoiceToText = () => {
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    if (!SpeechRecognition) return undefined;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript as string;
      setTranscript((prev: string) => `${prev} ${text}`.trim());
    };
    recognition.onend = () => setIsListening(false);
    if (isListening) recognition.start();
    return () => recognition.stop();
  }, [isListening]);

  return { transcript, isListening, start: () => setIsListening(true), stop: () => setIsListening(false) };
};

export default useVoiceToText;

