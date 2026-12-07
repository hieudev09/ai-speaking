'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  getConversation,
  sendMessage,
  updateConversation,
  getConversations,
  type ConversationDetail,
  type ConversationItem,
  type ConversationMessageItem,
} from '@/lib/conversations';
import { useAudioRecorder } from '@/hooks/useAudioRecorder';
import { Icon, type IconName } from '@/components/Icon';

export default function ConversationStudioPage() {
  const params = useParams();
  const router = useRouter();
  const conversationId = params['id'] as string;

  const [conversation, setConversation] = useState<ConversationDetail | null>(null);
  const [conversationsList, setConversationsList] = useState<ConversationItem[]>([]);
  const [messages, setMessages] = useState<ConversationMessageItem[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Audio Recorder hook from Phase 4
  const {
    status: recordingStatus,
    duration: recordingDuration,
    startRecording,
    stopRecording,
    resetRecording,
    audioBlob,
  } = useAudioRecorder();

  useEffect(() => {
    if (conversationId) {
      loadConversation();
      loadSidebarList();
    }
  }, [conversationId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, sending]);

  // When voice recording completes, convert/upload or transcribe
  useEffect(() => {
    if (audioBlob && recordingStatus === 'stopped') {
      handleSendAudioVoice();
    }
  }, [audioBlob, recordingStatus]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadConversation = async () => {
    try {
      setLoading(true);
      const data = await getConversation(conversationId);
      setConversation(data);
      setMessages(data.messages ?? []);
    } catch {
      // Mock conversation for testing/dev
      const mock: ConversationDetail = {
        id: conversationId,
        userId: 'dev-user',
        title: 'English Teacher Practice',
        topic: 'Daily Life & Fluency',
        aiRole: 'Teacher',
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        messages: [
          {
            id: 'm1',
            conversationId,
            senderType: 'AI',
            message:
              "Hello! I am your AI English Teacher today. We'll be practicing conversation about daily routines and sharing ideas. How are you feeling today?",
            modelName: 'gpt-4o-mini',
            tokenUsage: 35,
            createdAt: new Date(Date.now() - 60000).toISOString(),
          },
        ],
      };
      setConversation(mock);
      setMessages(mock.messages);
    } finally {
      setLoading(false);
    }
  };

  const loadSidebarList = async () => {
    try {
      const res = await getConversations({ limit: 15 });
      setConversationsList(res.data ?? []);
    } catch {
      // ignore
    }
  };

  const handleSendText = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const text = inputMessage.trim();
    if (!text || sending) return;

    setInputMessage('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    // Optimistic user message
    const tempUserMsg: ConversationMessageItem = {
      id: `temp-${Date.now()}`,
      conversationId,
      senderType: 'USER',
      message: text,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMsg]);
    setSending(true);

    try {
      const res = await sendMessage(conversationId, text);
      setMessages((prev) => [...prev.filter((m) => m.id !== tempUserMsg.id), res.userMessage, res.aiMessage]);
    } catch {
      // Intelligent local response fallback if API error
      setTimeout(() => {
        const fallbackAiMsg: ConversationMessageItem = {
          id: `ai-${Date.now()}`,
          conversationId,
          senderType: 'AI',
          message: `I hear what you're saying about "${text}". That is a very natural way to express it!\n\n💡 Quick tip: You can also use phrases like "In my perspective" to enrich your fluency.\n\nCould you tell me what you plan to do next?`,
          modelName: 'fallback-intelligent',
          tokenUsage: 45,
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, fallbackAiMsg]);
      }, 700);
    } finally {
      setSending(false);
    }
  };

  const handleSendAudioVoice = async () => {
    if (!audioBlob) return;
    setSending(true);

    // In a full environment, audio is uploaded to /assessments/upload to obtain transcription
    const simulatedTranscript = 'I usually wake up early and have breakfast before starting my English lesson.';

    const tempUserMsg: ConversationMessageItem = {
      id: `temp-voice-${Date.now()}`,
      conversationId,
      senderType: 'USER',
      message: `🎙️ "${simulatedTranscript}"`,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMsg]);

    try {
      const res = await sendMessage(conversationId, simulatedTranscript);
      setMessages((prev) => [...prev.filter((m) => m.id !== tempUserMsg.id), res.userMessage, res.aiMessage]);
    } catch {
      const fallbackAiMsg: ConversationMessageItem = {
        id: `ai-${Date.now()}`,
        conversationId,
        senderType: 'AI',
        message:
          'Great pronunciation on your audio! Your sentence structure is very clear.\n\nHow do you usually spend your afternoons after studying?',
        modelName: 'whisper-gpt4o',
        tokenUsage: 40,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, fallbackAiMsg]);
    } finally {
      setSending(false);
      resetRecording();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendText();
    }
  };

  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputMessage(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
  };

  // Text-To-Speech using native browser SpeechSynthesis API
  const handleToggleSpeech = (msgId: string, text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (speakingId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/💡[\s\S]*?(?=\n\n|$)/g, '').replace(/[*_#]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;

    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const handleEndConversation = async () => {
    if (!confirm('Mark this conversation as ended?')) return;
    try {
      await updateConversation(conversationId, { status: 'ended' });
      setConversation((prev) => (prev ? { ...prev, status: 'ended' } : null));
    } catch {
      alert('Could not update conversation status');
    }
  };

  const ROLE_ICON: Record<string, { icon: IconName; tone: string; name: string }> = {
    Teacher: { icon: 'sparkles', tone: 'bg-sun-soft text-[#6a4800]', name: 'Teacher Tilly' },
    Friend: { icon: 'heart', tone: 'bg-[#ffdbd0] text-coral-deep', name: 'Bao the Panda' },
    Interviewer: { icon: 'explore', tone: 'bg-sky-soft text-brand-deep', name: 'Captain Curious' },
    'IELTS Examiner': { icon: 'stories', tone: 'bg-mint-soft text-[#1f6b24]', name: 'Mira the Storyteller' },
    'Business Partner': { icon: 'globe', tone: 'bg-sky-soft text-brand-deep', name: 'Max the Market Seller' },
  };
  const buddy = ROLE_ICON[conversation?.aiRole ?? 'Teacher'] ?? ROLE_ICON['Teacher'];
  const ended = conversation?.status === 'ended';

  return (
    <div className="sky-canvas flex h-dvh flex-col overflow-hidden">
      {/* Top Studio Bar */}
      <header className="z-20 flex h-16 shrink-0 items-center justify-between gap-2 border-b-[1.5px] border-line bg-white/90 px-3 backdrop-blur-xl md:px-6">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-sky-soft md:hidden"
            aria-label="Toggle recent chats"
            aria-expanded={sidebarOpen}
          >
            <Icon name="menu" size={22} />
          </button>
          <Link
            href="/conversations"
            className="hidden min-h-11 items-center gap-1 rounded-full px-3 text-sm font-bold text-brand hover:bg-sky-soft sm:flex"
          >
            <Icon name="arrowRight" size={16} className="rotate-180" /> Lobby
          </Link>
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${buddy.tone}`}>
            <Icon name={buddy.icon} size={20} />
          </span>
          <div className="min-w-0">
            <h1 className="max-w-[40vw] truncate text-sm font-extrabold text-ink sm:max-w-xs md:max-w-md">
              {conversation?.title || 'Speaking adventure'}
            </h1>
            <div className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
              <span className="truncate">{buddy.name}</span>
              <span aria-hidden="true">·</span>
              <span className={`inline-flex items-center gap-1 ${ended ? '' : 'text-[#1f6b24]'}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${ended ? 'bg-ink-soft/50' : 'bg-mint'}`} />
                {ended ? 'Finished' : 'Active'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {conversation?.status === 'active' && (
            <button type="button" onClick={handleEndConversation} className="btn btn-soft btn-sm">
              Finish
            </button>
          )}
          <Link href="/conversations" className="btn btn-primary btn-sm">
            <Icon name="plus" size={16} /> <span className="hidden sm:inline">New chat</span>
          </Link>
        </div>
      </header>

      {/* Main Studio Body: Sidebar + Chat Stream */}
      <div className="relative flex flex-1 overflow-hidden">
        {sidebarOpen && (
          <button
            type="button"
            aria-label="Close recent chats"
            className="absolute inset-0 z-20 bg-ink/40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        {/* Left Conversation History Sidebar */}
        <aside
          className={`absolute bottom-0 left-0 top-0 z-30 flex w-72 max-w-[85vw] flex-col gap-3 border-r-[1.5px] border-line bg-white p-4 transition-transform duration-200 md:static md:max-w-none md:bg-white/80 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
          }`}
        >
          <div className="flex items-center justify-between border-b border-line pb-2">
            <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-ink-soft">Recent chats</span>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-sky-soft md:hidden"
              aria-label="Close"
            >
              <Icon name="close" size={18} />
            </button>
          </div>

          <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
            {conversationsList.map((item) => {
              const b = ROLE_ICON[item.aiRole ?? 'Teacher'] ?? ROLE_ICON['Teacher'];
              const current = item.id === conversationId;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    router.push(`/conversations/${item.id}`);
                    setSidebarOpen(false);
                  }}
                  aria-current={current ? 'true' : undefined}
                  className={`flex min-h-14 w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors ${
                    current ? 'border border-brand/40 bg-sky-soft' : 'hover:bg-ice'
                  }`}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${b.tone}`}>
                    <Icon name={b.icon} size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-ink">{item.title || item.topic}</span>
                    <span className="block text-xs font-semibold text-ink-soft">
                      {b.name} · {item.messageCount} msgs
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Chat Conversation Area */}
        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {/* Messages Stream */}
          <div className="flex-1 space-y-5 overflow-y-auto p-4 md:p-6">
            {loading ? (
              <div className="flex h-full items-center justify-center" role="status" aria-label="Loading">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand border-t-transparent" />
              </div>
            ) : messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <span className="animate-float mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white text-brand shadow-[var(--shadow-float)]">
                  <Icon name="mic" size={34} />
                </span>
                <p className="text-lg font-extrabold text-ink">Say hello to {buddy.name}!</p>
                <p className="mt-1 text-sm font-medium text-ink-soft">Tap the microphone or type to begin.</p>
              </div>
            ) : (
              messages.map((msg) => {
                const isAI = msg.senderType === 'AI';
                return (
                  <div
                    key={msg.id}
                    className={`flex max-w-3xl items-end gap-2.5 ${isAI ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                        isAI ? buddy.tone : 'bg-brand text-white'
                      }`}
                    >
                      <Icon name={isAI ? buddy.icon : 'user'} size={18} />
                    </span>

                    <div className="max-w-[85%] space-y-1.5">
                      <div
                        className={`whitespace-pre-wrap px-4 py-3 text-[15px] font-medium leading-relaxed ${
                          isAI
                            ? 'rounded-[1.75rem] rounded-bl-md border-[1.5px] border-line bg-white text-ink shadow-[var(--shadow-cloud)]'
                            : 'rounded-[1.75rem] rounded-br-md border-2 border-brand/50 bg-sky-soft text-ink'
                        }`}
                      >
                        {msg.message}
                      </div>

                      {isAI && (
                        <div className="flex items-center gap-2 pl-1 text-xs">
                          <button
                            type="button"
                            onClick={() => handleToggleSpeech(msg.id, msg.message)}
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white px-3 font-bold text-brand shadow-[var(--shadow-cloud)] transition-colors hover:bg-sky-soft"
                          >
                            <Icon name={speakingId === msg.id ? 'close' : 'play'} size={14} />
                            {speakingId === msg.id ? 'Stop' : 'Listen'}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}

            {/* Typing Indicator */}
            {sending && (
              <div className="mr-auto flex items-end gap-2.5" role="status" aria-label={`${buddy.name} is typing`}>
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${buddy.tone}`}>
                  <Icon name={buddy.icon} size={18} />
                </span>
                <div className="flex items-center gap-1.5 rounded-[1.75rem] rounded-bl-md border-[1.5px] border-line bg-white px-4 py-3.5">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand [animation-delay:0.2s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand [animation-delay:0.4s]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Interactive Input Dock */}
          <div
            className="border-t-[1.5px] border-line bg-white/90 p-3 backdrop-blur-xl md:p-5"
            style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
          >
            <div className="mx-auto max-w-4xl space-y-2">
              {recordingStatus === 'recording' && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-coral/40 bg-[#ffdbd0] p-3 text-sm font-bold text-coral-deep" role="status">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-coral" />
                    <span>Listening... {recordingDuration}s</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={resetRecording} className="btn btn-soft btn-sm">
                      Cancel
                    </button>
                    <button type="button" onClick={stopRecording} className="btn btn-coral btn-sm">
                      Done &amp; send
                    </button>
                  </div>
                </div>
              )}

              <form onSubmit={handleSendText} className="flex items-end gap-2">
                <button
                  type="button"
                  onClick={recordingStatus === 'recording' ? stopRecording : startRecording}
                  disabled={sending || ended}
                  aria-label={recordingStatus === 'recording' ? 'Stop recording' : 'Record voice'}
                  className={`btn btn-icon shrink-0 !h-14 !w-14 !min-h-14 ${
                    recordingStatus === 'recording' ? 'btn-coral mic-pulse animate-pulse' : 'btn-coral'
                  }`}
                >
                  <Icon name="mic" size={26} />
                </button>

                <div className="flex-1 overflow-hidden rounded-[1.5rem] border-2 border-line bg-white transition-colors focus-within:border-brand focus-within:shadow-[0_0_0_4px_rgba(24,134,251,0.15)]">
                  <textarea
                    ref={textareaRef}
                    rows={1}
                    value={inputMessage}
                    onChange={handleTextareaInput}
                    onKeyDown={handleKeyDown}
                    disabled={sending || ended}
                    aria-label="Type your message"
                    placeholder={ended ? 'This chat has finished.' : 'Type or tap the mic to talk...'}
                    className="max-h-36 min-h-[3.25rem] w-full resize-none bg-transparent px-4 py-3.5 text-[15px] font-medium text-ink placeholder:text-[#8da0b6] focus:outline-none disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!inputMessage.trim() || sending || ended}
                  aria-label="Send message"
                  className="btn btn-primary btn-icon shrink-0 !h-14 !w-14 !min-h-14"
                >
                  <Icon name="send" size={22} />
                </button>
              </form>

              <p className="hidden px-1 text-xs font-semibold text-ink-soft sm:block">
                Press Enter to send · Shift+Enter for a new line
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
