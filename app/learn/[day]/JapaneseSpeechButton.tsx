'use client';

import { useEffect, useState } from 'react';

type Props = { text: string; label?: string; className?: string };

export default function JapaneseSpeechButton({ text, label = 'Listen', className = 'button light' }: Props) {
  const [status, setStatus] = useState<'idle' | 'speaking' | 'unavailable'>('idle');

  useEffect(() => () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  function speak() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setStatus('unavailable');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.86;
    const voices = window.speechSynthesis.getVoices();
    const japaneseVoice = voices.find((voice) => voice.lang.toLowerCase() === 'ja-jp')
      ?? voices.find((voice) => voice.lang.toLowerCase().startsWith('ja'));
    if (japaneseVoice) utterance.voice = japaneseVoice;
    utterance.onstart = () => setStatus('speaking');
    utterance.onend = () => setStatus('idle');
    utterance.onerror = () => setStatus('unavailable');
    window.speechSynthesis.speak(utterance);
  }

  return <span className="jgt-speech-control">
    <button type="button" className={className} onClick={speak} disabled={status === 'speaking'}>
      {status === 'speaking' ? 'Playing…' : label}
    </button>
    {status === 'unavailable' && <small role="status">Japanese speech playback is not available in this browser.</small>}
  </span>;
}
