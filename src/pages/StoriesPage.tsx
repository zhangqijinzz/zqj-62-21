import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Lock,
  Unlock,
  MapPin,
  X,
  Tag,
  Edit2,
  Trash2,
  Heart,
  Sparkles,
  MessageCircle,
  Save,
  ChevronLeft,
} from 'lucide-react'
import PageWrapper from '@/components/PageWrapper'
import Tape from '@/components/Tape'
import { useAppStore } from '@/store/useAppStore'
import type { CityStory, EmotionTag, StoryReaction } from '@/types'

const storyImages: Record<string, string> = {
  cs1: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=a%20boy%20doing%20homework%20on%20a%20city%20rooftop%20at%20sunset%20with%20distant%20skyscrapers%20warm%20lighting&image_size=square',
  cs2: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=children%20playing%20football%20soccer%20in%20a%20narrow%20Chinese%20alley%20urban%20village%20happy&image_size=square',
  cs3: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=a%20girl%20reading%20textbook%20at%20a%20wet%20market%20fish%20stall%20early%20morning%20China&image_size=square',
  cs4: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=a%20boy%20drawing%20in%20a%20dimly%20lit%20stairwell%20colorful%20drawings%20on%20wall%20China&image_size=square',
  cs5: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=rooftop%20vegetable%20garden%20tomatoes%20cucumbers%20elderly%20Chinese%20woman%20urban%20village&image_size=square',
  cs6: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=a%20lonely%20child%20using%20a%20public%20payphone%20at%20night%20small%20shop%20urban%20village%20China&image_size=square',
}

const emotionEmojiMap: Record<EmotionTag, string> = {
  感动: '🥹',
  温暖: '☀️',
  心酸: '💔',
  励志: '💪',
  共鸣: '🤝',
  怀念: '🌙',
  期待: '✨',
  苦涩: '🌧️',
}

const allEmotions: EmotionTag[] = ['感动', '温暖', '心酸', '励志', '共鸣', '怀念', '期待', '苦涩']

interface StoryListProps {
  onSelectStory: (story: CityStory) => void
  filterTag?: string | null
  onClearFilter?: () => void
}

function StoryList({ onSelectStory, filterTag, onClearFilter }: StoryListProps) {
  const cityStories = useAppStore((state) => state.cityStories)
  const unlocked = cityStories.filter((s) => s.unlocked).length

  const displayStories = filterTag
    ? cityStories.filter((s) => s.unlocked && s.tags.includes(filterTag))
    : cityStories

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <Link
          to="/parkour"
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border-3 border-ink-black font-bold text-ink-black"
          style={{ boxShadow: '3px 3px 0 #1A1A1A' }}
        >
          <ArrowLeft size={18} />
          返回跑酷
        </Link>
        <h1 className="handwritten text-3xl md:text-4xl text-ink-black">
          📖 城市故事集 ({unlocked}/{cityStories.length})
        </h1>
        <div className="w-[140px]" />
      </div>

      {filterTag && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="text-ink-black/60">正在按标签筛选：</span>
          <span
            className="inline-flex items-center gap-1 px-3 py-1 bg-neon-orange/20 border-2 border-neon-orange text-neon-orange font-bold rounded-full"
          >
            <Tag size={14} />
            {filterTag}
          </span>
          <button
            onClick={onClearFilter}
            className="text-sm text-ink-black/50 hover:text-ink-black underline"
          >
            清除筛选
          </button>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayStories.map((story, index) => (
          <motion.div
            key={story.id}
            className={`relative sticker-border overflow-hidden cursor-pointer ${
              story.unlocked ? 'bg-white' : 'bg-ink-black/5'
            }`}
            style={{ transform: `rotate(${(index % 3 - 1) * 1.5}deg)` }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ rotate: 0, y: -4, boxShadow: '8px 8px 0 #1A1A1A' }}
            onClick={() => story.unlocked && onSelectStory(story)}
          >
            <Tape
              color={story.unlocked ? 'orange' : 'yellow'}
              rotate={-4}
              width={60}
              className="top-0 left-6"
            />

            <div className="relative aspect-video overflow-hidden">
              {story.unlocked ? (
                <img
                  src={storyImages[story.id]}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-ink-black/20 flex items-center justify-center">
                  <Lock size={48} className="text-ink-black/40" />
                </div>
              )}
            </div>

            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                {story.unlocked ? (
                  <Unlock size={16} className="text-neon-orange" />
                ) : (
                  <Lock size={16} className="text-ink-black/40" />
                )}
                <span className={`text-sm font-bold ${story.unlocked ? 'text-neon-orange' : 'text-ink-black/40'}`}>
                  {story.unlocked ? '已解锁' : '未解锁 — 去跑酷收集碎片吧！'}
                </span>
              </div>

              <h3 className={`handwritten text-2xl mb-2 ${story.unlocked ? 'text-ink-black' : 'text-ink-black/40'}`}>
                {story.unlocked ? story.title : '???'}
              </h3>

              {story.unlocked && (
                <>
                  <div className="flex items-center gap-1 text-sm text-ink-black/50 mb-3">
                    <MapPin size={14} />
                    {story.location}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {story.tags.map((tag) => (
                      <span
                        key={tag}
                        onClick={(e) => {
                          e.stopPropagation()
                        }}
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-paper-cream border border-ink-black/10 text-xs font-bold text-ink-black/70 rounded-full"
                      >
                        <Tag size={10} />
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-ink-black/70 leading-relaxed text-sm">
                    {story.content.slice(0, 60)}...
                  </p>
                </>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}

interface ReactionFormProps {
  storyId: string
  existingReaction?: StoryReaction
  onCancel?: () => void
  onSave: () => void
}

function ReactionForm({ storyId, existingReaction, onCancel, onSave }: ReactionFormProps) {
  const addStoryReaction = useAppStore((state) => state.addStoryReaction)
  const updateStoryReaction = useAppStore((state) => state.updateStoryReaction)

  const [selectedEmotions, setSelectedEmotions] = useState<EmotionTag[]>(
    existingReaction?.emotions ?? [],
  )
  const [reflection, setReflection] = useState(existingReaction?.reflection ?? '')

  const toggleEmotion = (emotion: EmotionTag) => {
    setSelectedEmotions((prev) =>
      prev.includes(emotion)
        ? prev.filter((e) => e !== emotion)
        : [...prev, emotion],
    )
  }

  const handleSave = () => {
    if (selectedEmotions.length === 0 && !reflection.trim()) return

    if (existingReaction) {
      updateStoryReaction(existingReaction.id, selectedEmotions, reflection.trim())
    } else {
      addStoryReaction(storyId, selectedEmotions, reflection.trim())
    }
    onSave()
  }

  return (
    <div className="bg-paper-cream border-3 border-ink-black p-5" style={{ boxShadow: '4px 4px 0 #1A1A1A' }}>
      <h4 className="handwritten text-xl mb-4 flex items-center gap-2">
        <Sparkles className="text-neon-orange" size={20} />
        {existingReaction ? '编辑我的感受' : '写下我的感受'}
      </h4>

      <div className="mb-4">
        <p className="text-sm font-bold text-ink-black mb-2">选择此刻的心情（可多选）：</p>
        <div className="flex flex-wrap gap-2">
          {allEmotions.map((emotion) => {
            const selected = selectedEmotions.includes(emotion)
            return (
              <button
                key={emotion}
                onClick={() => toggleEmotion(emotion)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 border-2 rounded-full font-bold text-sm transition-all ${
                  selected
                    ? 'bg-neon-orange border-neon-orange text-white scale-105'
                    : 'bg-white border-ink-black/20 text-ink-black/70 hover:border-ink-black/40'
                }`}
              >
                <span>{emotionEmojiMap[emotion]}</span>
                {emotion}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm font-bold text-ink-black mb-2">写点什么吧（可选）：</p>
        <textarea
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="这个故事让我想起了..."
          rows={3}
          className="w-full p-3 bg-white border-2 border-ink-black/20 text-ink-black placeholder-ink-black/30 focus:border-neon-orange focus:outline-none resize-none rounded-sm"
          maxLength={200}
        />
        <p className="text-xs text-ink-black/40 mt-1 text-right">{reflection.length}/200</p>
      </div>

      <div className="flex gap-2 justify-end">
        {onCancel && (
          <button
            onClick={onCancel}
            className="px-4 py-2 border-2 border-ink-black/20 font-bold text-ink-black/60 hover:bg-ink-black/5 rounded-sm"
          >
            取消
          </button>
        )}
        <button
          onClick={handleSave}
          disabled={selectedEmotions.length === 0 && !reflection.trim()}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-neon-orange border-2 border-ink-black font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ boxShadow: '2px 2px 0 #1A1A1A' }}
        >
          <Save size={16} />
          保存
        </button>
      </div>
    </div>
  )
}

interface StoryDetailProps {
  story: CityStory
  onBack: () => void
  onSelectStory: (story: CityStory) => void
  onFilterByTag: (tag: string) => void
}

function StoryDetail({ story, onBack, onSelectStory, onFilterByTag }: StoryDetailProps) {
  const storyReactions = useAppStore((state) => state.storyReactions)
  const removeStoryReaction = useAppStore((state) => state.removeStoryReaction)
  const profile = useAppStore((state) => state.profile)
  const allStories = useAppStore((state) => state.cityStories)

  const [showForm, setShowForm] = useState(false)
  const [editingReaction, setEditingReaction] = useState<StoryReaction | null>(null)

  const myReactions = useMemo(
    () => storyReactions.filter((r) => r.storyId === story.id),
    [storyReactions, story.id],
  )

  const relatedStories = useMemo(() => {
    return allStories
      .filter((s) => s.unlocked && s.id !== story.id && s.tags.some((t) => story.tags.includes(t)))
      .map((s) => ({
        story: s,
        matchCount: s.tags.filter((t) => story.tags.includes(t)).length,
      }))
      .sort((a, b) => b.matchCount - a.matchCount)
      .slice(0, 3)
  }, [allStories, story])

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-3xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border-3 border-ink-black font-bold text-ink-black"
          style={{ boxShadow: '3px 3px 0 #1A1A1A' }}
        >
          <ChevronLeft size={18} />
          返回列表
        </button>
      </div>

      <motion.article
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        className="relative bg-white sticker-border overflow-hidden mb-8"
      >
        <Tape color="orange" rotate={-3} width={80} className="top-0 left-10" />

        <div className="relative aspect-video overflow-hidden">
          <img
            src={storyImages[story.id]}
            alt={story.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-3">
            <Unlock size={18} className="text-neon-orange" />
            <span className="text-sm font-bold text-neon-orange">已解锁</span>
          </div>

          <h1 className="handwritten text-3xl md:text-4xl mb-3 text-ink-black">{story.title}</h1>

          <div className="flex items-center gap-1 text-sm text-ink-black/60 mb-4">
            <MapPin size={16} />
            {story.location}
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {story.tags.map((tag) => (
              <button
                key={tag}
                onClick={() => onFilterByTag(tag)}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-paper-cream border-2 border-ink-black/10 font-bold text-sm text-ink-black/70 rounded-full hover:bg-neon-orange/10 hover:border-neon-orange/50 hover:text-neon-orange transition-colors"
              >
                <Tag size={12} />
                {tag}
              </button>
            ))}
          </div>

          <p className="text-ink-black/80 leading-loose text-base md:text-lg whitespace-pre-line">
            {story.content}
          </p>
        </div>
      </motion.article>

      {relatedStories.length > 0 && (
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h3 className="handwritten text-2xl mb-4 flex items-center gap-2 text-ink-black">
            <Sparkles className="text-neon-orange" size={22} />
            相关故事
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedStories.map(({ story: rs, matchCount }, idx) => (
              <motion.div
                key={rs.id}
                className="bg-white sticker-border p-4 cursor-pointer overflow-hidden"
                style={{ transform: `rotate(${(idx - 1) * 1}deg)` }}
                whileHover={{ rotate: 0, y: -2 }}
                onClick={() => onSelectStory(rs)}
              >
                <div className="aspect-video overflow-hidden mb-3">
                  <img
                    src={storyImages[rs.id]}
                    alt={rs.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="handwritten text-lg mb-2 text-ink-black">{rs.title}</h4>
                <div className="flex flex-wrap gap-1">
                  {rs.tags
                    .filter((t) => story.tags.includes(t))
                    .slice(0, 2)
                    .map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 bg-neon-orange/10 text-neon-orange text-xs font-bold rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  {matchCount > 2 && (
                    <span className="px-2 py-0.5 bg-ink-black/5 text-ink-black/50 text-xs font-bold rounded-full">
                      +{matchCount - 2}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      <motion.section
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="handwritten text-2xl flex items-center gap-2 text-ink-black">
            <MessageCircle className="text-neon-orange" size={22} />
            读者回应 ({myReactions.length})
          </h3>
          {!showForm && !editingReaction && (
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-neon-orange border-2 border-ink-black font-bold text-white"
              style={{ boxShadow: '2px 2px 0 #1A1A1A' }}
            >
              <Heart size={16} />
              写感受
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {(showForm || editingReaction) && (
            <motion.div
              key="form"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 overflow-hidden"
            >
              <ReactionForm
                storyId={story.id}
                existingReaction={editingReaction ?? undefined}
                onCancel={() => {
                  setShowForm(false)
                  setEditingReaction(null)
                }}
                onSave={() => {
                  setShowForm(false)
                  setEditingReaction(null)
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {myReactions.length === 0 ? (
          <div className="text-center py-12 bg-paper-cream/50 border-2 border-dashed border-ink-black/10">
            <p className="text-ink-black/40 handwritten text-xl">还没有回应，来做第一个吧 ✨</p>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {myReactions.map((reaction) => (
                <motion.div
                  key={reaction.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative bg-white border-3 border-ink-black p-5"
                  style={{ boxShadow: '3px 3px 0 #1A1A1A' }}
                >
                  <div className="absolute -top-3 left-6 bg-neon-orange px-3 py-0.5 border-2 border-ink-black">
                    <span className="text-xs font-bold text-white">{formatDate(reaction.createdAt)}</span>
                  </div>

                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{profile.avatar}</span>
                      <div>
                        <p className="font-bold text-ink-black">{profile.nickname}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditingReaction(reaction)}
                        className="p-1.5 text-ink-black/40 hover:text-neon-orange hover:bg-neon-orange/10 rounded-sm"
                        title="编辑"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('确定要删除这条感受吗？')) {
                            removeStoryReaction(reaction.id)
                          }
                        }}
                        className="p-1.5 text-ink-black/40 hover:text-red-500 hover:bg-red-50 rounded-sm"
                        title="删除"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {reaction.emotions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {reaction.emotions.map((e) => (
                        <span
                          key={e}
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-neon-orange/10 border border-neon-orange/30 text-neon-orange text-sm font-bold rounded-full"
                        >
                          <span>{emotionEmojiMap[e]}</span>
                          {e}
                        </span>
                      ))}
                    </div>
                  )}

                  {reaction.reflection && (
                    <p className="text-ink-black/75 leading-relaxed whitespace-pre-line">
                      {reaction.reflection}
                    </p>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.section>
    </motion.div>
  )
}

export default function StoriesPage() {
  const [selectedStory, setSelectedStory] = useState<CityStory | null>(null)
  const [filterTag, setFilterTag] = useState<string | null>(null)

  const handleFilterByTag = (tag: string) => {
    setFilterTag(tag)
    setSelectedStory(null)
  }

  return (
    <PageWrapper>
      <AnimatePresence mode="wait">
        {selectedStory ? (
          <StoryDetail
            key="detail"
            story={selectedStory}
            onBack={() => setSelectedStory(null)}
            onSelectStory={setSelectedStory}
            onFilterByTag={handleFilterByTag}
          />
        ) : (
          <StoryList
            key="list"
            onSelectStory={setSelectedStory}
            filterTag={filterTag}
            onClearFilter={() => setFilterTag(null)}
          />
        )}
      </AnimatePresence>
    </PageWrapper>
  )
}
