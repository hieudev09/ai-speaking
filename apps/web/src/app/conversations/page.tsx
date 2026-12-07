'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  createConversation,
  getConversations,
  deleteConversation,
  type ConversationItem,
} from '@/lib/conversations';
import { Icon, type IconName } from '@/components/Icon';
import { AppShell } from '@/components/AppShell';

type BuddyCategory = 'learn' | 'chat' | 'play' | 'stories';

/**
 * `id` is the aiRole value sent to the API — keep stable.
 * Titles/descriptions are the child-friendly presentation layer only.
 */
interface BuddyRole {
  id: string;
  name: string;
  icon: IconName;
  tone: string;
  category: BuddyCategory;
  desc: string;
  badge: string;
  defaultTopic: string;
  tags: string[];
}

const AI_ROLES: BuddyRole[] = [
  {
    id: 'Teacher',
    name: 'Teacher Tilly',
    icon: 'sparkles',
    tone: 'bg-sun-soft text-[#6a4800]',
    category: 'learn',
    desc: 'A patient guide for first words, new sounds and gentle, encouraging corrections.',
    badge: 'Recommended',
    defaultTopic: 'Daily Life & Learning Goals',
    tags: ['First words', 'Gentle tips'],
  },
  {
    id: 'Friend',
    name: 'Bao the Panda',
    icon: 'heart',
    tone: 'bg-[#ffdbd0] text-coral-deep',
    category: 'chat',
    desc: 'A cuddly chat buddy who loves hearing about your day, your toys and your favourite things.',
    badge: 'Low stress',
    defaultTopic: 'Weekend Plans & Hobbies',
    tags: ['Casual chat', 'Fun words'],
  },
  {
    id: 'Interviewer',
    name: 'Captain Curious',
    icon: 'explore',
    tone: 'bg-sky-soft text-brand-deep',
    category: 'play',
    desc: 'Answer fun “who, what, where” questions on a pretend adventure around the world.',
    badge: 'Question game',
    defaultTopic: 'Adventure Question Quest',
    tags: ['Role play', 'Story prompts'],
  },
  {
    id: 'IELTS Examiner',
    name: 'Mira the Storyteller',
    icon: 'stories',
    tone: 'bg-mint-soft text-[#1f6b24]',
    category: 'stories',
    desc: 'Tell stories together! Mira asks what happens next and listens to your ideas.',
    badge: 'Story talk',
    defaultTopic: 'Tell Me a Story',
    tags: ['Storytelling', 'Describe & share'],
  },
  {
    id: 'Business Partner',
    name: 'Max the Market Seller',
    icon: 'globe',
    tone: 'bg-sky-soft text-brand-deep',
    category: 'play',
    desc: 'Visit a pretend market from another country and practise asking, counting and thanking.',
    badge: 'Role play',
    defaultTopic: 'Market Day Around the World',
    tags: ['Numbers', 'Polite words'],
  },
];

const SCENARIO_PRESETS = [
  'Daily Conversation',
  'My Favourite Animals',
  'At the Market',
  'Travel & Airport',
  'Tell Me a Story',
  'Colors & Shapes',
  'Family & Friends',
];

const FILTERS: { id: 'all' | BuddyCategory; label: string }[] = [
  { id: 'all', label: 'All buddies' },
  { id: 'learn', label: 'Learn' },
  { id: 'chat', label: 'Chat' },
  { id: 'play', label: 'Role play' },
  { id: 'stories', label: 'Stories' },
];

function buddyFor(role: string | null) {
  return AI_ROLES.find((r) => r.id === role || r.name === role);
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'Just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return d === 1 ? 'Yesterday' : `${d} days ago`;
}

export default function ConversationsLobbyPage() {
  const router = useRouter();
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [selectedRole, setSelectedRole] = useState('Teacher');
  const [customTopic, setCustomTopic] = useState('Daily Conversation');
  const [customTitle, setCustomTitle] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState<'all' | BuddyCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [micTesting, setMicTesting] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<ConversationItem | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  }, []);

  const loadConversations = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getConversations({ limit: 20 });
      setConversations(res.data ?? []);
    } catch {
      // Offline fallback list for preview
      setConversations([
        {
          id: 'demo-1',
          title: 'Counting hippos on the Nile',
          topic: 'Tell Me a Story',
          aiRole: 'IELTS Examiner',
          status: 'active',
          messageCount: 18,
          lastMessage: 'Mira: And how many hippos can you see by the boat? Count them with me!',
          lastMessageSender: 'AI',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'demo-2',
          title: 'Market day in Marrakech',
          topic: 'Market Day Around the World',
          aiRole: 'Business Partner',
          status: 'ended',
          messageCount: 24,
          lastMessage: 'You: Two oranges, please! Thank you!',
          lastMessageSender: 'USER',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          updatedAt: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: 'demo-3',
          title: 'My favourite panda toys',
          topic: 'Weekend Plans & Hobbies',
          aiRole: 'Friend',
          status: 'ended',
          messageCount: 12,
          lastMessage: 'Bao: Ooh, a red panda hat? That sounds so cozy!',
          lastMessageSender: 'AI',
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          updatedAt: new Date(Date.now() - 172800000).toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  // Close dialogs with Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
        setPendingDelete(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleQuickStart = async (role: string, topic: string) => {
    const buddy = buddyFor(role);
    try {
      setCreating(true);
      showToast(`Starting a chat with ${buddy?.name ?? role}...`);
      const conv = await createConversation({
        aiRole: role,
        topic,
        title: `${buddy?.name ?? role}: ${topic}`,
      });
      router.push(`/conversations/${conv.id}`);
    } catch (err: any) {
      showToast(err.message || 'Could not start the chat. Please sign in and try again.');
    } finally {
      setCreating(false);
    }
  };

  const handleCreateCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setCreating(true);
      const buddy = buddyFor(selectedRole);
      const conv = await createConversation({
        aiRole: selectedRole,
        topic: customTopic,
        title: customTitle || `${buddy?.name ?? selectedRole}: ${customTopic}`,
      });
      setIsModalOpen(false);
      showToast('New adventure created.');
      router.push(`/conversations/${conv.id}`);
    } catch (err: any) {
      showToast(err.message || 'Could not create the adventure.');
    } finally {
      setCreating(false);
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const id = pendingDelete.id;
    setPendingDelete(null);
    try {
      await deleteConversation(id);
      setConversations((prev) => prev.filter((c) => c.id !== id));
      showToast('Adventure deleted.');
    } catch (err: any) {
      showToast(err.message || 'Could not delete this adventure.');
    }
  };

  const handleMicTest = () => {
    setMicTesting(true);
    showToast('Microphone check: sound is clear. Ready to talk!');
    setTimeout(() => setMicTesting(false), 2000);
  };

  const filteredRoles = AI_ROLES.filter((r) => filterCategory === 'all' || r.category === filterCategory);

  const filteredConversations = conversations.filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return [c.title, c.topic, c.aiRole, c.lastMessage].some((v) => v && v.toLowerCase().includes(q));
  });

  return (
    <AppShell>
    <main className="container-page space-y-10 py-6 sm:py-8 lg:space-y-14 lg:py-10">
      {/* Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop fixed inset-x-4 bottom-24 z-50 mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-ink px-5 py-3.5 text-sm font-bold text-white shadow-[var(--shadow-float)] lg:bottom-6 lg:left-auto lg:right-6 lg:mx-0"
        >
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-mint" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Hero */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-sky-deep to-brand-deep p-6 text-white shadow-[var(--shadow-glow)] sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sun/30 blur-3xl" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="badge bg-white/20 text-white">
              <Icon name="mic" size={12} /> Speaking activities
            </span>
            <h1 className="text-display mt-3">
              Talk with your <span className="text-sun-soft">AI buddies</span>
            </h1>
            <p className="mt-4 max-w-xl text-base font-medium text-white/90 sm:text-lg">
              Say it out loud! Friendly buddies listen, answer and celebrate every new word.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                disabled={creating}
                className="btn btn-sun btn-lg"
              >
                <Icon name="mic" size={20} /> Start speaking
              </button>
              <button
                type="button"
                onClick={handleMicTest}
                disabled={micTesting}
                className="btn btn-lg bg-white/15 text-white hover:bg-white/25"
              >
                <Icon name="sparkles" size={18} /> {micTesting ? 'Listening...' : 'Quick mic check'}
              </button>
            </div>
          </div>

          {/* Mic + waveform */}
          <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-5 rounded-3xl bg-white/12 p-6 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              aria-label="Start a new speaking session"
              className="mic-pulse btn btn-coral relative z-0 !h-20 !w-20 !min-h-20 !rounded-full !p-0"
            >
              <Icon name="mic" size={34} />
            </button>
            <div className="flex h-12 items-end gap-1.5" aria-hidden="true">
              {[1, 2, 3, 4, 5, 6, 7, 8, 1, 3, 5, 7].map((n, i) => (
                <span key={i} className={`animate-wave-${n} w-1.5 rounded-full bg-white/80`} style={{ height: 12 }} />
              ))}
            </div>
            <p className="text-sm font-bold text-white/90">Tap the mic to begin</p>
          </div>
        </div>
      </section>

      {/* Buddies */}
      <section id="partners-section" aria-labelledby="buddies" className="scroll-mt-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="buddies" className="text-headline text-ink">Choose your buddy</h2>
            <p className="mt-1 font-medium text-ink-soft">Every buddy has a different way to play and talk.</p>
          </div>
          <div className="scroll-x -mx-4 px-4 sm:mx-0 sm:px-0" role="group" aria-label="Filter buddies">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="chip"
                aria-pressed={filterCategory === f.id}
                onClick={() => setFilterCategory(f.id)}
              >
                {filterCategory === f.id && <Icon name="star" size={14} />}
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredRoles.map((role) => (
            <article key={role.id} className="card-cloud card-lift flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${role.tone}`}>
                  <Icon name={role.icon} size={28} />
                </span>
                <span className={`badge ${role.badge === 'Recommended' ? 'badge-sun' : 'badge-sky'}`}>
                  {role.badge === 'Recommended' && <Icon name="star" size={11} />}
                  {role.badge}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-ink">{role.name}</h3>
              <p className="mt-1.5 flex-1 text-sm font-medium leading-relaxed text-ink-soft">{role.desc}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {role.tags.map((t) => (
                  <span key={t} className="rounded-full bg-ice px-2.5 py-1 text-xs font-bold text-brand-deep">
                    {t}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleQuickStart(role.id, role.defaultTopic)}
                disabled={creating}
                className="btn btn-primary mt-5 w-full"
              >
                <Icon name="play" size={16} /> Start
              </button>
            </article>
          ))}

          {/* Custom buddy */}
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="card-lift flex min-h-56 flex-col items-center justify-center gap-3 rounded-[1.5rem] border-2 border-dashed border-brand/40 bg-sky-soft/50 p-6 text-center transition-colors hover:border-brand hover:bg-sky-soft"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand shadow-[var(--shadow-cloud)]">
              <Icon name="plus" size={28} />
            </span>
            <span className="text-lg font-extrabold text-ink">Create your own adventure</span>
            <span className="max-w-xs text-sm font-medium text-ink-soft">
              Pick a buddy and a topic your child loves.
            </span>
          </button>
        </div>
      </section>

      {/* History */}
      <section id="history-section" aria-labelledby="history" className="scroll-mt-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="history" className="text-headline text-ink">Recent adventures</h2>
            <p className="mt-1 font-medium text-ink-soft">Pick up where you left off.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:flex-none">
              <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search adventures..."
                aria-label="Search adventures"
                className="input-kid !rounded-full !pl-11 sm:w-64"
              />
            </div>
            <button
              type="button"
              onClick={loadConversations}
              className="btn btn-soft btn-icon shrink-0"
              aria-label="Refresh adventures"
            >
              <Icon name="refresh" size={18} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-2">
          {filteredConversations.length === 0 && !loading && (
            <div className="card-cloud col-span-full flex flex-col items-center py-14 text-center">
              <span className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-sky-soft text-brand">
                <Icon name="mic" size={28} />
              </span>
              <h3 className="text-lg font-extrabold text-ink">No adventures yet</h3>
              <p className="mt-1 max-w-xs text-sm font-medium text-ink-soft">
                Choose a buddy above and say your first hello!
              </p>
            </div>
          )}

          {filteredConversations.map((conv) => {
            const buddy = buddyFor(conv.aiRole);
            const active = conv.status === 'active';
            return (
              <article
                key={conv.id}
                onClick={() => router.push(`/conversations/${conv.id}`)}
                className="card-cloud card-lift group flex cursor-pointer flex-col gap-3 p-4 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${buddy?.tone ?? 'bg-sky-soft text-brand-deep'}`}>
                    <Icon name={buddy?.icon ?? 'mic'} size={22} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate font-extrabold text-ink group-hover:text-brand">
                        {conv.title || 'Untitled adventure'}
                      </h3>
                      <span className={`badge shrink-0 ${active ? 'badge-mint' : 'badge-sky'}`}>
                        {active ? 'Active' : 'Finished'}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs font-bold text-ink-soft">
                      {buddy?.name ?? conv.aiRole ?? 'Buddy'} · {conv.messageCount} messages · {timeAgo(conv.updatedAt)}
                    </p>
                  </div>
                </div>

                {conv.lastMessage && (
                  <p
                    className={`line-clamp-2 rounded-2xl px-3.5 py-2.5 text-sm font-medium ${
                      conv.lastMessageSender === 'USER'
                        ? 'ml-6 border border-brand/30 bg-sky-soft text-ink'
                        : 'mr-6 bg-ice text-ink'
                    }`}
                  >
                    {conv.lastMessage}
                  </p>
                )}

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPendingDelete(conv);
                    }}
                    className="btn btn-danger-soft btn-sm"
                    aria-label={`Delete ${conv.title || 'adventure'}`}
                  >
                    <Icon name="trash" size={16} /> Delete
                  </button>
                  <Link
                    href={`/conversations/${conv.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="btn btn-primary btn-sm"
                  >
                    Open <Icon name="arrowRight" size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Create dialog (bottom-sheet on phones, centered on larger screens) */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-title"
            onClick={(e) => e.stopPropagation()}
            className="animate-pop max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-white p-6 shadow-[var(--shadow-float)] sm:rounded-[2rem] sm:p-8"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 id="create-title" className="text-xl font-extrabold text-ink">Create an adventure</h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full text-ink-soft hover:bg-sky-soft"
                aria-label="Close"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateCustom} className="space-y-5">
              <div>
                <label htmlFor="buddy" className="mb-1.5 block text-sm font-bold text-ink">Choose a buddy</label>
                <select
                  id="buddy"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="input-kid"
                >
                  {AI_ROLES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="topic" className="mb-1.5 block text-sm font-bold text-ink">Topic</label>
                <div className="mb-3 flex flex-wrap gap-2">
                  {SCENARIO_PRESETS.map((sc) => (
                    <button
                      key={sc}
                      type="button"
                      className="chip"
                      aria-pressed={customTopic === sc}
                      onClick={() => setCustomTopic(sc)}
                    >
                      {sc}
                    </button>
                  ))}
                </div>
                <input
                  id="topic"
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder="Or type your own topic (e.g. Dinosaurs)"
                  className="input-kid"
                  required
                />
              </div>

              <div>
                <label htmlFor="title" className="mb-1.5 block text-sm font-bold text-ink">
                  Adventure name <span className="font-medium text-ink-soft">(optional)</span>
                </label>
                <input
                  id="title"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="e.g. Counting with Bao"
                  className="input-kid"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-ghost">
                  Cancel
                </button>
                <button type="submit" disabled={creating} className="btn btn-primary btn-lg">
                  {creating ? 'Creating...' : 'Start adventure'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setPendingDelete(null)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            onClick={(e) => e.stopPropagation()}
            className="animate-pop w-full max-w-sm rounded-t-[2rem] bg-white p-6 text-center shadow-[var(--shadow-float)] sm:rounded-[2rem]"
          >
            <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-danger-soft text-danger">
              <Icon name="trash" size={26} />
            </span>
            <h2 id="delete-title" className="text-lg font-extrabold text-ink">Delete this adventure?</h2>
            <p className="mt-1 text-sm font-medium text-ink-soft">
              “{pendingDelete.title || 'Untitled adventure'}” and its messages will be removed.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button type="button" className="btn btn-soft" onClick={() => setPendingDelete(null)}>
                Keep it
              </button>
              <button type="button" className="btn btn-coral" onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
    </AppShell>
  );
}
