
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, GenerateContentResponse, LiveServerMessage, Modality } from "@google/genai";
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../types';

interface Message {
  role: 'user' | 'model';
  text: string;
}

// Helper functions for Audio Processing
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const Chatbot: React.FC = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  
  const welcomeMessages: Record<Language, string> = {
    en: 'Hello! I am your Balakai Assistant. How can I help you today?',
    ru: 'Здравствуйте! Я ваш ассистент Balakai. Чем я могу вам помочь сегодня?',
    es: '¡Hola! Soy su asistente de Balakai. ¿En qué puedo ayudarle hoy?'
  };

  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: welcomeMessages[language] }
  ]);
  
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const chatSessionRef = useRef<any>(null);

  useEffect(() => {
    // Reset messages when language changes
    setMessages([{ role: 'model', text: welcomeMessages[language] }]);
    chatSessionRef.current = null; // Reset session
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isTyping, isVoiceMode]);

  const getSystemInstruction = () => {
    const langNames: Record<Language, string> = { en: 'English', ru: 'Russian', es: 'Spanish' };
    return `You are a friendly, professional assistant for Balakai Daycare Center in Hoffman Estates, IL. 
    You must communicate in ${langNames[language]}. 
    Programs: Infant, Toddler, Preschool, After School. Hours: Mon-Fri 6:30 AM-6:30 PM. Phone: (847) 555-0100. 
    Teachers have 15+ years experience and speak English, Russian, and Spanish.`;
  };

  const initChat = () => {
    if (!chatSessionRef.current) {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      chatSessionRef.current = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: getSystemInstruction(),
        },
      });
    }
    return chatSessionRef.current;
  };

  const handleSend = async (forcedText?: string) => {
    const textToSend = forcedText || input;
    if (!textToSend.trim() || isTyping) return;

    const userMessage = textToSend.trim();
    if (!forcedText) setInput('');
    
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const chat = initChat();
      const stream = await chat.sendMessageStream({ message: userMessage });
      
      let fullResponse = "";
      setMessages(prev => [...prev, { role: 'model', text: "" }]);

      for await (const chunk of stream) {
        const c = chunk as GenerateContentResponse;
        const newText = c.text || "";
        fullResponse += newText;
        
        setMessages(prev => {
          const newMessages = [...prev];
          const lastIdx = newMessages.length - 1;
          if (newMessages[lastIdx].role === 'model') {
            newMessages[lastIdx] = { ...newMessages[lastIdx], text: fullResponse };
          }
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Chatbot Error:", error);
    } finally {
      setIsTyping(false);
    }
  };

  const startVoiceMode = async () => {
    setIsVoiceMode(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
    
    try {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });

      sessionPromiseRef.current = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } },
          },
          systemInstruction: getSystemInstruction(),
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            const source = audioContextRef.current!.createMediaStreamSource(streamRef.current!);
            const scriptProcessor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) int16[i] = inputData[i] * 32768;
              const pcmBlob = { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' };
              sessionPromiseRef.current?.then((session) => session.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextRef.current!.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.inputTranscription) {
              setMessages(prev => [...prev, { role: 'user', text: message.serverContent!.inputTranscription!.text }]);
            }
            if (message.serverContent?.outputTranscription) {
              setMessages(prev => [...prev, { role: 'model', text: message.serverContent!.outputTranscription!.text }]);
            }
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outputAudioContextRef.current) {
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputAudioContextRef.current.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContextRef.current, 24000, 1);
              const source = outputAudioContextRef.current.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputAudioContextRef.current.destination);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
            }
          },
          onerror: (e) => console.error(e),
          onclose: () => stopVoiceMode(),
        }
      });
    } catch (err) {
      console.error(err);
      stopVoiceMode();
    }
  };

  const stopVoiceMode = () => {
    setIsVoiceMode(false);
    streamRef.current?.getTracks().forEach(track => track.stop());
    audioContextRef.current?.close();
    outputAudioContextRef.current?.close();
    sessionPromiseRef.current?.then(s => s.close());
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      {isOpen && (
        <div className={`mb-4 w-85 sm:w-96 ${isVoiceMode ? 'h-[600px]' : 'h-[550px]'} bg-white rounded-[2.5rem] shadow-2xl border border-blue-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300`}>
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-5 text-white flex justify-between items-center shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl">🤖</div>
              <div>
                <h3 className="font-bold">Balakai Assistant</h3>
                <p className="text-xs text-blue-100 capitalize">{language}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={isVoiceMode ? stopVoiceMode : startVoiceMode} className="p-2 hover:bg-white/10 rounded-xl transition">
                {isVoiceMode ? '⏹️' : '📞'}
              </button>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-xl transition">✕</button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-blue-50/30">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed ${
                  msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none shadow-lg' : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-none'
                }`}>
                  {msg.text || "..."}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {!isVoiceMode && (
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex gap-2 bg-gray-50 p-1.5 rounded-2xl border border-gray-100 focus-within:border-blue-400 focus-within:bg-white transition-all">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="..."
                  className="flex-1 px-3 py-2 bg-transparent focus:outline-none text-sm"
                />
                <button 
                  onClick={() => handleSend()}
                  disabled={isTyping || !input.trim()}
                  className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 transition"
                >
                  🚀
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-3xl transition-all duration-300 transform hover:scale-110 bg-blue-600 text-white"
      >
        {isOpen ? '✕' : '💬'}
      </button>
    </div>
  );
};

export default Chatbot;
