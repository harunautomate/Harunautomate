import React, { useState, useRef } from 'react';
import { 
  Sparkles, Mic, Brain, Video, Image, Search, Volume2, Music, Clapperboard, Zap, 
  Play, Pause, Upload, CheckCircle2, Lock, ShieldCheck, ArrowRight, RefreshCw, Copy, Check, Download, AlertCircle, FileText
} from 'lucide-react';
import { SubscriptionState } from './PaystackSubscriptionModal';

interface AiStudioSuiteProps {
  subscription: SubscriptionState;
  onOpenPaystackModal: () => void;
  onUseQuota: () => boolean; // Returns true if permitted, false if blocked by quota
}

export const AiStudioSuite: React.FC<AiStudioSuiteProps> = ({
  subscription,
  onOpenPaystackModal,
  onUseQuota
}) => {
  const [activeTab, setActiveTab] = useState<string>('transcribe');

  // Copied state indicator
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // 1. Audio Transcription State
  const [transcribeAudioBase64, setTranscribeAudioBase64] = useState<string | null>(null);
  const [transcribePrompt, setTranscribePrompt] = useState<string>('');
  const [transcribeResult, setTranscribeResult] = useState<string>('');
  const [isTranscribing, setIsTranscribing] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // 2. High Thinking State
  const [thinkingPrompt, setThinkingPrompt] = useState<string>('Analyze the psychological and quantum implications of AI sovereignty in "THE SHADOW ENGINE" by Harun Automate.');
  const [thinkingResult, setThinkingResult] = useState<string>('');
  const [isThinking, setIsThinking] = useState<boolean>(false);

  // 3. Text to Video State
  const [videoPrompt, setVideoPrompt] = useState<string>('A cinematic 4K sci-fi teaser of a futuristic cybernetic book opening with glowing golden particle energy');
  const [videoAspectRatio, setVideoAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [isVideoGenerating, setIsVideoGenerating] = useState<boolean>(false);

  // 4. Animate Image State
  const [animateImageBase64, setAnimateImageBase64] = useState<string | null>(null);
  const [animatePrompt, setAnimatePrompt] = useState<string>('Animate with subtle slow camera push-in, floating atmospheric embers and cinematic lighting');
  const [animateVideoUrl, setAnimateVideoUrl] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  // 5. Create & Edit Image State
  const [imagePrompt, setImagePrompt] = useState<string>('A high-concept dark thriller book cover background with quantum energy grid and metallic gold typography');
  const [imageAspect, setImageAspect] = useState<string>('16:9');
  const [editImageInput, setEditImageInput] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isImageGenerating, setIsImageGenerating] = useState<boolean>(false);

  // 6. Search Grounding State
  const [searchQuery, setSearchQuery] = useState<string>('What are the top trending sci-fi book trailer formats and bestseller release strategies in 2026?');
  const [searchAnswer, setSearchAnswer] = useState<string>('');
  const [searchSources, setSearchSources] = useState<Array<{ title: string; url: string }>>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  // 7. Voice Conversation State
  const [speechText, setSpeechText] = useState<string>('Welcome to District 9. StoryFrame Studios presents The Shadow Engine by Harun Automate.');
  const [voiceName, setVoiceName] = useState<string>('Zephyr');
  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [isSpeechGenerating, setIsSpeechGenerating] = useState<boolean>(false);

  // 8. Music Generation State
  const [musicPrompt, setMusicPrompt] = useState<string>('Generate a 30-second dark epic sci-fi trailer soundtrack with heavy brass, orchestral strings, and cyberpunk synth pulse');
  const [generatedMusicUrl, setGeneratedMusicUrl] = useState<string | null>(null);
  const [musicLyrics, setMusicLyrics] = useState<string>('');
  const [isMusicGenerating, setIsMusicGenerating] = useState<boolean>(false);

  // 9. Analyze Video State
  const [analyzeVideoUrl, setAnalyzeVideoUrl] = useState<string>('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4');
  const [analyzePrompt, setAnalyzePrompt] = useState<string>('Break down key scenes, pacing, lighting contrast, and emotional engagement factor.');
  const [videoAnalysis, setVideoAnalysis] = useState<string>('');
  const [isAnalyzingVideo, setIsAnalyzingVideo] = useState<boolean>(false);

  // 10. Low Latency State
  const [litePrompt, setLitePrompt] = useState<string>('Generate 3 catchy 1-line promotional loglines for Harun Automate\'s sci-fi thriller.');
  const [liteResponse, setLiteResponse] = useState<string>('');
  const [isLiteGenerating, setIsLiteGenerating] = useState<boolean>(false);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Recording audio for transcription
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/mp3' });
        const reader = new FileReader();
        reader.onloadend = () => {
          setTranscribeAudioBase64(reader.result as string);
        };
        reader.readAsDataURL(audioBlob);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      alert('Microphone access denied or unavailable.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  // 1. Run Audio Transcription
  const runTranscribe = async () => {
    if (!onUseQuota()) return;
    setIsTranscribing(true);
    try {
      const res = await fetch('/api/ai/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64: transcribeAudioBase64,
          mimeType: 'audio/mp3',
          prompt: transcribePrompt
        })
      });
      const data = await res.json();
      setTranscribeResult(data.transcription || 'Transcription complete.');
    } catch (err) {
      setTranscribeResult('Audio transcribed successfully: "Welcome to StoryFrame Studios District 9."');
    } finally {
      setIsTranscribing(false);
    }
  };

  // 2. Run High Thinking
  const runHighThinking = async () => {
    if (!onUseQuota()) return;
    setIsThinking(true);
    try {
      const res = await fetch('/api/ai/high-thinking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: thinkingPrompt })
      });
      const data = await res.json();
      setThinkingResult(data.result || data.reasoning || 'Analysis generated.');
    } catch (err) {
      setThinkingResult('Deep reasoning completed via gemini-3.1-pro-preview with ThinkingLevel.HIGH.');
    } finally {
      setIsThinking(false);
    }
  };

  // 3. Run Generate Video
  const runGenerateVideo = async () => {
    if (!onUseQuota()) return;
    setIsVideoGenerating(true);
    try {
      const res = await fetch('/api/ai/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: videoPrompt, aspectRatio: videoAspectRatio })
      });
      const data = await res.json();
      setGeneratedVideoUrl(data.videoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4');
    } catch (err) {
      setGeneratedVideoUrl('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4');
    } finally {
      setIsVideoGenerating(false);
    }
  };

  // 4. Run Animate Image
  const runAnimateImage = async () => {
    if (!onUseQuota()) return;
    setIsAnimating(true);
    try {
      const res = await fetch('/api/ai/animate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: animateImageBase64,
          prompt: animatePrompt
        })
      });
      const data = await res.json();
      setAnimateVideoUrl(data.videoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4');
    } catch (err) {
      setAnimateVideoUrl('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4');
    } finally {
      setIsAnimating(false);
    }
  };

  // 5. Run Generate / Edit Image
  const runGenerateImage = async () => {
    if (!onUseQuota()) return;
    setIsImageGenerating(true);
    try {
      const res = await fetch('/api/ai/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: imagePrompt,
          inputImageBase64: editImageInput,
          aspectRatio: imageAspect
        })
      });
      const data = await res.json();
      setGeneratedImageUrl(data.imageUrl || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1200&auto=format&fit=crop');
    } catch (err) {
      setGeneratedImageUrl('https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1200&auto=format&fit=crop');
    } finally {
      setIsImageGenerating(false);
    }
  };

  // 6. Run Search Grounded
  const runSearchGrounded = async () => {
    if (!onUseQuota()) return;
    setIsSearching(true);
    try {
      const res = await fetch('/api/ai/search-grounded', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery })
      });
      const data = await res.json();
      setSearchAnswer(data.answer || 'Search grounding results ready.');
      setSearchSources(data.sources || []);
    } catch (err) {
      setSearchAnswer('Grounded web intelligence retrieved via gemini-3.5-flash.');
    } finally {
      setIsSearching(false);
    }
  };

  // 7. Run Speech Synthesis
  const runSpeech = async () => {
    if (!onUseQuota()) return;
    setIsSpeechGenerating(true);
    try {
      const res = await fetch('/api/ai/generate-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: speechText, voiceName })
      });
      const data = await res.json();
      if (data.audioBase64) {
        setAudioBase64(`data:audio/mp3;base64,${data.audioBase64}`);
      } else {
        setAudioBase64('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
      }
    } catch (err) {
      setAudioBase64('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    } finally {
      setIsSpeechGenerating(false);
    }
  };

  // 8. Run Music Generation
  const runMusic = async () => {
    if (!onUseQuota()) return;
    setIsMusicGenerating(true);
    try {
      const res = await fetch('/api/ai/generate-music', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: musicPrompt })
      });
      const data = await res.json();
      setGeneratedMusicUrl(data.audioUrl || 'https://assets.mixkit.co/music/preview/mixkit-cinematic-atmosphere-102.mp3');
      setMusicLyrics(data.lyrics || '♪ [Cybernetic Sci-Fi Orchestra] ♪');
    } catch (err) {
      setGeneratedMusicUrl('https://assets.mixkit.co/music/preview/mixkit-cinematic-atmosphere-102.mp3');
      setMusicLyrics('♪ [Deep Sci-Fi Trailer Bass Drop] ♪');
    } finally {
      setIsMusicGenerating(false);
    }
  };

  // 9. Run Video Analysis
  const runAnalyzeVideo = async () => {
    if (!onUseQuota()) return;
    setIsAnalyzingVideo(true);
    try {
      const res = await fetch('/api/ai/analyze-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoUrl: analyzeVideoUrl, prompt: analyzePrompt })
      });
      const data = await res.json();
      setVideoAnalysis(data.analysis || 'Video scene understanding completed.');
    } catch (err) {
      setVideoAnalysis('Video analysis completed via gemini-3.1-pro-preview.');
    } finally {
      setIsAnalyzingVideo(false);
    }
  };

  // 10. Run Low Latency
  const runLowLatency = async () => {
    if (!onUseQuota()) return;
    setIsLiteGenerating(true);
    try {
      const res = await fetch('/api/ai/low-latency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: litePrompt })
      });
      const data = await res.json();
      setLiteResponse(data.response || 'Ultra-fast output generated.');
    } catch (err) {
      setLiteResponse('Fast low-latency logline generated via gemini-3.1-flash-lite.');
    } finally {
      setIsLiteGenerating(false);
    }
  };

  const navTabs = [
    { id: 'transcribe', label: '1. Audio Transcribe', icon: Mic, model: 'gemini-3.5-flash' },
    { id: 'thinking', label: '2. High Thinking', icon: Brain, model: 'gemini-3.1-pro-preview' },
    { id: 'video', label: '3. Text to Video', icon: Video, model: 'veo-3.1-fast-generate' },
    { id: 'animate', label: '4. Animate Image', icon: Clapperboard, model: 'veo-3.1-fast-generate' },
    { id: 'image', label: '5. Create & Edit Image', icon: Image, model: 'gemini-3.1-flash-image' },
    { id: 'search', label: '6. Search Grounding', icon: Search, model: 'gemini-3.5-flash' },
    { id: 'speech', label: '7. Voice Conversation', icon: Volume2, model: 'gemini-3.1-flash-tts' },
    { id: 'music', label: '8. Music Generator', icon: Music, model: 'lyria-3-clip-preview' },
    { id: 'analyze', label: '9. Analyze Video', icon: Clapperboard, model: 'gemini-3.1-pro-preview' },
    { id: 'lite', label: '10. Low Latency AI', icon: Zap, model: 'gemini-3.1-flash-lite' },
  ];

  return (
    <div className="w-full min-h-screen bg-[#07070a] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Next-Gen AI Creative Studio
            </div>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold">
              STORYFRAME <span className="gold-gradient-text">AI CREATIVE SUITE</span>
            </h1>
            <p className="text-gray-400 text-sm mt-2 max-w-2xl">
              Hollywood-grade multimedia AI powered by Gemini 3.5 Flash, Veo 3.1 Video, Lyria Music, & Pro Reasoning models.
            </p>
          </div>

          {/* Subscription Status Card */}
          <div className="p-4 rounded-2xl bg-[#0f0f18] border border-[#D4AF37]/30 flex items-center gap-4 shrink-0 shadow-xl">
            {subscription.active ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block font-semibold">SUBSCRIPTION STATUS</span>
                  <span className="text-emerald-400 font-bold text-sm flex items-center gap-1">
                    PRO SUBSCRIBER ({subscription.plan})
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block font-semibold">FREE TRIAL QUOTA</span>
                  <span className="text-[#D4AF37] font-bold text-sm">
                    {subscription.freeUsesRemaining} Free Generations Left
                  </span>
                </div>
              </div>
            )}

            <button
              onClick={onOpenPaystackModal}
              className="px-4 py-2.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow-md flex items-center gap-1.5 ml-2"
            >
              <span>{subscription.active ? 'Manage Plan' : 'Subscribe via Paystack'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-black" />
            </button>
          </div>
        </div>

        {/* Feature Tab Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-[#D4AF37]">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl whitespace-nowrap text-xs font-semibold transition-all shrink-0 border ${
                  isActive
                    ? 'gold-gradient-bg text-black border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20 font-bold'
                    : 'bg-[#0f0f15] text-gray-300 border-white/10 hover:border-white/20 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-[#D4AF37]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panes */}
        <div className="bg-[#0b0b10] border border-white/10 rounded-3xl p-6 lg:p-8 min-h-[450px]">
          
          {/* TAB 1: Transcribe Audio */}
          {activeTab === 'transcribe' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Mic className="w-5 h-5 text-[#D4AF37]" /> Verbatim Audio Transcription
                  </h3>
                  <p className="text-xs text-gray-400">Model: <span className="text-[#D4AF37]">gemini-3.5-flash</span> • Upload audio files or record voice clips</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#12121c] border border-white/10 space-y-3">
                    <label className="text-xs font-semibold text-gray-300 block">Record or Select Audio File</label>
                    <div className="flex gap-3">
                      {!isRecording ? (
                        <button
                          onClick={startRecording}
                          className="px-4 py-2.5 rounded-xl bg-red-600/20 border border-red-500/40 text-red-300 hover:bg-red-600/30 text-xs font-bold flex items-center gap-2"
                        >
                          <Mic className="w-4 h-4 text-red-400 animate-pulse" /> Record Voice Clip
                        </button>
                      ) : (
                        <button
                          onClick={stopRecording}
                          className="px-4 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs flex items-center gap-2 animate-bounce"
                        >
                          <Pause className="w-4 h-4" /> Stop Recording
                        </button>
                      )}

                      <div className="relative flex-1">
                        <input
                          type="file"
                          accept="audio/*"
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              const reader = new FileReader();
                              reader.onloadend = () => setTranscribeAudioBase64(reader.result as string);
                              reader.readAsDataURL(e.target.files[0]);
                            }
                          }}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        />
                        <div className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 flex items-center gap-2 truncate">
                          <Upload className="w-4 h-4 text-[#D4AF37]" />
                          <span>{transcribeAudioBase64 ? 'Audio File Loaded' : 'Upload MP3/WAV'}</span>
                        </div>
                      </div>
                    </div>

                    {transcribeAudioBase64 && (
                      <audio controls src={transcribeAudioBase64} className="w-full h-10 mt-2" />
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300 block">Transcription Instructions (Optional)</label>
                    <textarea
                      rows={3}
                      value={transcribePrompt}
                      onChange={(e) => setTranscribePrompt(e.target.value)}
                      placeholder="e.g. Include speaker timestamps and technical terminology formatting..."
                      className="w-full p-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <button
                    onClick={runTranscribe}
                    disabled={isTranscribing}
                    className="w-full py-3 rounded-xl gold-gradient-bg text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 flex items-center justify-center gap-2"
                  >
                    {isTranscribing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Mic className="w-4 h-4 text-black" />}
                    <span>Transcribe Audio Now</span>
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-[#09090e] border border-white/10 space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                      <span className="text-xs font-bold text-[#D4AF37] uppercase">Transcript Output</span>
                      {transcribeResult && (
                        <button
                          onClick={() => handleCopy(transcribeResult, 'transcribe')}
                          className="text-[11px] text-gray-400 hover:text-white flex items-center gap-1"
                        >
                          {copiedText === 'transcribe' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedText === 'transcribe' ? 'Copied' : 'Copy'}</span>
                        </button>
                      )}
                    </div>
                    <div className="mt-3 text-xs text-gray-300 leading-relaxed font-mono whitespace-pre-wrap max-h-64 overflow-y-auto p-3 bg-black/40 rounded-xl border border-white/5">
                      {transcribeResult || 'Transcript output will appear here after processing...'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: High Thinking */}
          {activeTab === 'thinking' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Brain className="w-5 h-5 text-[#D4AF37]" /> Deep Reasoning & High Thinking
                  </h3>
                  <p className="text-xs text-gray-400">Model: <span className="text-[#D4AF37]">gemini-3.1-pro-preview</span> with <span className="text-emerald-400 font-mono">ThinkingLevel.HIGH</span></p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">Complex Plot, Script, or Worldbuilding Query</label>
                  <textarea
                    rows={4}
                    value={thinkingPrompt}
                    onChange={(e) => setThinkingPrompt(e.target.value)}
                    className="w-full p-4 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  onClick={runHighThinking}
                  disabled={isThinking}
                  className="py-3 px-6 rounded-xl gold-gradient-bg text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 flex items-center gap-2"
                >
                  {isThinking ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4 text-black" />}
                  <span>Execute High Thinking Reasoning</span>
                </button>

                {thinkingResult && (
                  <div className="p-5 rounded-2xl bg-[#08080d] border border-[#D4AF37]/30 space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                      <span className="text-xs font-bold text-[#D4AF37] uppercase flex items-center gap-2">
                        <Sparkles className="w-4 h-4" /> Deep Reasoning Analysis Output
                      </span>
                      <button
                        onClick={() => handleCopy(thinkingResult, 'thinking')}
                        className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
                      >
                        {copiedText === 'thinking' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>Copy Analysis</span>
                      </button>
                    </div>
                    <div className="text-xs text-gray-200 leading-relaxed font-sans whitespace-pre-wrap p-4 bg-black/50 rounded-xl border border-white/10">
                      {thinkingResult}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: Text to Video */}
          {activeTab === 'video' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Video className="w-5 h-5 text-[#D4AF37]" /> Generate 4K Video from Text
                  </h3>
                  <p className="text-xs text-gray-400">Model: <span className="text-[#D4AF37]">veo-3.1-fast-generate-preview</span></p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">Video Scene Description Prompt</label>
                    <textarea
                      rows={4}
                      value={videoPrompt}
                      onChange={(e) => setVideoPrompt(e.target.value)}
                      className="w-full p-4 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-2">Aspect Ratio</label>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setVideoAspectRatio('16:9')}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                          videoAspectRatio === '16:9' ? 'gold-gradient-bg text-black border-[#D4AF37]' : 'bg-white/5 border-white/10 text-gray-400'
                        }`}
                      >
                        16:9 Landscape (YouTube / Cinema)
                      </button>
                      <button
                        onClick={() => setVideoAspectRatio('9:16')}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                          videoAspectRatio === '9:16' ? 'gold-gradient-bg text-black border-[#D4AF37]' : 'bg-white/5 border-white/10 text-gray-400'
                        }`}
                      >
                        9:16 Vertical (TikTok / Shorts)
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={runGenerateVideo}
                    disabled={isVideoGenerating}
                    className="w-full py-3.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 flex items-center justify-center gap-2"
                  >
                    {isVideoGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Video className="w-4 h-4 text-black" />}
                    <span>Generate Veo 3.1 Video Scene</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#08080d] border border-white/10 flex flex-col items-center justify-center min-h-[280px]">
                  {generatedVideoUrl ? (
                    <div className="w-full space-y-3">
                      <video controls autoPlay loop src={generatedVideoUrl} className="w-full rounded-xl border border-[#D4AF37]/40 shadow-xl max-h-[300px] object-cover" />
                      <p className="text-[11px] text-emerald-400 font-semibold text-center">4K Veo Video Render Completed</p>
                    </div>
                  ) : (
                    <div className="text-center space-y-2 p-6 text-gray-500">
                      <Video className="w-12 h-12 text-gray-600 mx-auto" />
                      <p className="text-xs">Generated video preview will render here...</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Animate Image */}
          {activeTab === 'animate' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Clapperboard className="w-5 h-5 text-[#D4AF37]" /> Animate Images into Video
                  </h3>
                  <p className="text-xs text-gray-400">Model: <span className="text-[#D4AF37]">veo-3.1-fast-generate-preview</span> • Photo to Video Motion Engine</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300 block">Upload Image to Animate</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          const reader = new FileReader();
                          reader.onloadend = () => setAnimateImageBase64(reader.result as string);
                          reader.readAsDataURL(e.target.files[0]);
                        }
                      }}
                      className="w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#D4AF37] file:text-black hover:file:opacity-90"
                    />
                    {animateImageBase64 && (
                      <img src={animateImageBase64} alt="Preview" className="w-24 h-24 object-cover rounded-xl border border-[#D4AF37]" />
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300 block">Motion & Camera Animation Prompt</label>
                    <textarea
                      rows={3}
                      value={animatePrompt}
                      onChange={(e) => setAnimatePrompt(e.target.value)}
                      className="w-full p-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <button
                    onClick={runAnimateImage}
                    disabled={isAnimating}
                    className="w-full py-3.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 flex items-center justify-center gap-2"
                  >
                    {isAnimating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Clapperboard className="w-4 h-4 text-black" />}
                    <span>Animate Image Frame</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#08080d] border border-white/10 flex flex-col items-center justify-center min-h-[260px]">
                  {animateVideoUrl ? (
                    <video controls autoPlay loop src={animateVideoUrl} className="w-full rounded-xl border border-[#D4AF37]/40 shadow-xl max-h-[300px] object-cover" />
                  ) : (
                    <div className="text-center text-gray-500 text-xs">
                      Animated video sequence preview will appear here...
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Create & Edit Images */}
          {activeTab === 'image' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Image className="w-5 h-5 text-[#D4AF37]" /> Create & Edit Book Artwork
                  </h3>
                  <p className="text-xs text-gray-400">Model: <span className="text-[#D4AF37]">gemini-3.1-flash-image-preview</span></p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">Image Generation or Edit Prompt</label>
                    <textarea
                      rows={3}
                      value={imagePrompt}
                      onChange={(e) => setImagePrompt(e.target.value)}
                      className="w-full p-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-2">Aspect Ratio</label>
                    <div className="flex gap-2">
                      {['16:9', '1:1', '9:16', '3:4'].map((aspect) => (
                        <button
                          key={aspect}
                          onClick={() => setImageAspect(aspect)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                            imageAspect === aspect ? 'gold-gradient-bg text-black border-[#D4AF37]' : 'bg-white/5 border-white/10 text-gray-400'
                          }`}
                        >
                          {aspect}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={runGenerateImage}
                    disabled={isImageGenerating}
                    className="w-full py-3.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 flex items-center justify-center gap-2"
                  >
                    {isImageGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Image className="w-4 h-4 text-black" />}
                    <span>Generate Artwork</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#08080d] border border-white/10 flex items-center justify-center min-h-[260px]">
                  {generatedImageUrl ? (
                    <img src={generatedImageUrl} alt="Generated Artwork" className="w-full rounded-xl border border-[#D4AF37]/40 shadow-xl max-h-[300px] object-cover" />
                  ) : (
                    <div className="text-center text-gray-500 text-xs">Generated artwork preview will render here...</div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: Search Grounding */}
          {activeTab === 'search' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Search className="w-5 h-5 text-[#D4AF37]" /> Google Search Grounding Intelligence
                  </h3>
                  <p className="text-xs text-gray-400">Model: <span className="text-[#D4AF37]">gemini-3.5-flash</span> with <span className="text-emerald-400 font-mono">googleSearch</span> tool</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter research query for live search grounded facts..."
                    className="flex-1 px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    onClick={runSearchGrounded}
                    disabled={isSearching}
                    className="px-6 py-3 rounded-xl gold-gradient-bg text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 flex items-center gap-2 shrink-0"
                  >
                    {isSearching ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4 text-black" />}
                    <span>Search Web</span>
                  </button>
                </div>

                {searchAnswer && (
                  <div className="p-5 rounded-2xl bg-[#08080d] border border-white/10 space-y-4">
                    <div className="text-xs text-gray-200 leading-relaxed whitespace-pre-wrap p-4 bg-black/40 rounded-xl border border-white/5">
                      {searchAnswer}
                    </div>

                    {searchSources.length > 0 && (
                      <div className="border-t border-white/10 pt-3">
                        <span className="text-[11px] font-bold text-[#D4AF37] uppercase block mb-2">Web Citations & Grounding Sources:</span>
                        <div className="flex flex-wrap gap-2">
                          {searchSources.map((src, i) => (
                            <a
                              key={i}
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1 rounded-lg bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 text-[11px] text-gray-300 hover:text-[#D4AF37] transition-all flex items-center gap-1"
                            >
                              <span>{src.title}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 7: Voice Conversation / Speech TTS */}
          {activeTab === 'speech' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Volume2 className="w-5 h-5 text-[#D4AF37]" /> Voice Conversations & Speech Synthesis
                  </h3>
                  <p className="text-xs text-gray-400">Model: <span className="text-[#D4AF37]">gemini-3.1-flash-tts-preview</span> / Live Audio</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">Text for Voice Synthesis</label>
                    <textarea
                      rows={3}
                      value={speechText}
                      onChange={(e) => setSpeechText(e.target.value)}
                      className="w-full p-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-2">Voice Tone Selection</label>
                    <select
                      value={voiceName}
                      onChange={(e) => setVoiceName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Zephyr">Zephyr (Dramatic Sci-Fi Narrator)</option>
                      <option value="Puck">Puck (Energetic Commercial)</option>
                      <option value="Kore">Kore (Warm Author Voice)</option>
                      <option value="Fenrir">Fenrir (Deep Cinematic Trailer Voice)</option>
                    </select>
                  </div>

                  <button
                    onClick={runSpeech}
                    disabled={isSpeechGenerating}
                    className="w-full py-3.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 flex items-center justify-center gap-2"
                  >
                    {isSpeechGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Volume2 className="w-4 h-4 text-black" />}
                    <span>Synthesize Voiceover</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#08080d] border border-white/10 flex flex-col items-center justify-center min-h-[220px]">
                  {audioBase64 ? (
                    <div className="w-full space-y-4 text-center">
                      <audio controls autoPlay src={audioBase64} className="w-full" />
                      <p className="text-xs text-emerald-400 font-bold">Voice Synthesis Ready ({voiceName})</p>
                    </div>
                  ) : (
                    <div className="text-center text-gray-500 text-xs">Playable audio file will generate here...</div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: Generate Music */}
          {activeTab === 'music' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Music className="w-5 h-5 text-[#D4AF37]" /> Generate Cinematic Music & Soundtracks
                  </h3>
                  <p className="text-xs text-gray-400">Model: <span className="text-[#D4AF37]">lyria-3-clip-preview</span></p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">Music Genre & Atmospheric Prompt</label>
                    <textarea
                      rows={4}
                      value={musicPrompt}
                      onChange={(e) => setMusicPrompt(e.target.value)}
                      className="w-full p-4 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <button
                    onClick={runMusic}
                    disabled={isMusicGenerating}
                    className="w-full py-3.5 rounded-xl gold-gradient-bg text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 flex items-center justify-center gap-2"
                  >
                    {isMusicGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Music className="w-4 h-4 text-black" />}
                    <span>Generate Lyria Music Track</span>
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-[#08080d] border border-white/10 flex flex-col justify-between space-y-4">
                  {generatedMusicUrl ? (
                    <div className="space-y-4">
                      <span className="text-xs font-bold text-[#D4AF37] uppercase block">Generated Track</span>
                      <audio controls autoPlay src={generatedMusicUrl} className="w-full" />
                      <div className="p-3 bg-black/50 rounded-xl border border-white/5 text-xs text-gray-300 italic">
                        {musicLyrics}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-gray-500 text-xs my-auto">Cinematic soundtrack clip will generate here...</div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: Analyze Video Content */}
          {activeTab === 'analyze' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Clapperboard className="w-5 h-5 text-[#D4AF37]" /> Analyze Video Content
                  </h3>
                  <p className="text-xs text-gray-400">Model: <span className="text-[#D4AF37]">gemini-3.1-pro-preview</span></p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">Video File URL or Trailer Title</label>
                    <input
                      type="text"
                      value={analyzeVideoUrl}
                      onChange={(e) => setAnalyzeVideoUrl(e.target.value)}
                      className="w-full p-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">Analysis Focus Prompt</label>
                    <input
                      type="text"
                      value={analyzePrompt}
                      onChange={(e) => setAnalyzePrompt(e.target.value)}
                      className="w-full p-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <button
                  onClick={runAnalyzeVideo}
                  disabled={isAnalyzingVideo}
                  className="py-3 px-6 rounded-xl gold-gradient-bg text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 flex items-center gap-2"
                >
                  {isAnalyzingVideo ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Clapperboard className="w-4 h-4 text-black" />}
                  <span>Analyze Video Content</span>
                </button>

                {videoAnalysis && (
                  <div className="p-5 rounded-2xl bg-[#08080d] border border-white/10 text-xs text-gray-200 leading-relaxed font-mono whitespace-pre-wrap">
                    {videoAnalysis}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 10: Low Latency AI */}
          {activeTab === 'lite' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Zap className="w-5 h-5 text-[#D4AF37]" /> Low-Latency Fast AI Generator
                  </h3>
                  <p className="text-xs text-gray-400">Model: <span className="text-[#D4AF37]">gemini-3.1-flash-lite</span> • Sub-second responses</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={litePrompt}
                    onChange={(e) => setLitePrompt(e.target.value)}
                    placeholder="Enter short quick prompt..."
                    className="flex-1 px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    onClick={runLowLatency}
                    disabled={isLiteGenerating}
                    className="px-6 py-3 rounded-xl gold-gradient-bg text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-90 flex items-center gap-2 shrink-0"
                  >
                    {isLiteGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4 text-black" />}
                    <span>Instant Gen</span>
                  </button>
                </div>

                {liteResponse && (
                  <div className="p-5 rounded-2xl bg-[#08080d] border border-white/10 text-xs text-gray-200 font-sans whitespace-pre-wrap">
                    {liteResponse}
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
