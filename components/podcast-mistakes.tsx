"use client"

import React, { useState, useRef } from "react"

// مكونات واجهة المستخدم الأساسية (بدون shadcn/ui)
/**
 * A card component that displays content in a container with a shadow and border.
 * @param {object} props - The props for the component.
 * @param {React.ReactNode} props.children - The content to display in the card.
 * @param {string} [props.className=""] - Additional CSS classes to apply to the card.
 * @returns {React.ReactElement} The card component.
 */
const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-lg shadow-md border border-gray-200 ${className}`}>{children}</div>
)

/**
 * A card header component that displays content in the header of a card.
 * @param {object} props - The props for the component.
 * @param {React.ReactNode} props.children - The content to display in the card header.
 * @param {string} [props.className=""] - Additional CSS classes to apply to the card header.
 * @returns {React.ReactElement} The card header component.
 */
const CardHeader = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`p-6 border-b border-gray-200 ${className}`}>{children}</div>
)

/**
 * A card title component that displays a title in a card.
 * @param {object} props - The props for the component.
 * @param {React.ReactNode} props.children - The content to display as the card title.
 * @param {string} [props.className=""] - Additional CSS classes to apply to the card title.
 * @returns {React.ReactElement} The card title component.
 */
const CardTitle = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h3 className={`text-xl font-bold text-gray-800 ${className}`}>{children}</h3>
)

/**
 * A card content component that displays content in the body of a card.
 * @param {object} props - The props for the component.
 * @param {React.ReactNode} props.children - The content to display in the card.
 * @param {string} [props.className=""] - Additional CSS classes to apply to the card content.
 * @returns {React.ReactElement} The card content component.
 */
const CardContent = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`p-6 ${className}`}>{children}</div>
)

/**
 * A button component that can be clicked.
 * @param {object} props - The props for the component.
 * @param {React.ReactNode} props.children - The content to display in the button.
 * @param {() => void} props.onClick - The function to call when the button is clicked.
 * @param {string} [props.className=""] - Additional CSS classes to apply to the button.
 * @param {"default" | "secondary"} [props.variant="default"] - The variant of the button.
 * @returns {React.ReactElement} The button component.
 */
const Button = ({
  children,
  onClick,
  className = "",
  variant = "default",
}: {
  children: React.ReactNode
  onClick: () => void
  className?: string
  variant?: "default" | "secondary"
}) => {
  const baseStyles = "px-4 py-2 rounded-lg font-medium transition-all duration-200"
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  }

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}

/**
 * The main component for the Podcast Mistakes application.
 * It displays the podcast player, episodes, videos, and gallery.
 * @returns {React.ReactElement} The PodcastMistakes component.
 */
const PodcastMistakes = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [currentAudioIndex, setCurrentAudioIndex] = useState(0)
  const [activeTab, setActiveTab] = useState("episodes")
  const audioRef = useRef<HTMLAudioElement>(null)

  // مصادر صوتية متعددة باللغة العربية
 const audioSources = [
  {
    title: "الحلقة الأولى: أخطاء الإعلانات الكلاسيكية",
    description: "استمع إلى أكثر الأخطاء الكوميدية في تاريخ الإعلانات",
    src: "/audio/episode1.mp3",
    duration: "3:00", // ← غير إلى 3:00
    date: "2024-01-15"
  },
  {
    title: "الحلقة الثانية: إعلانات السيارات المضحكة", 
    description: "أغرب وأطرف الأخطاء في إعلانات السيارات",
    src: "/audio/episode2.mp3",
    duration: "3:00", // ← غير إلى 3:00
    date: "2024-01-22"
  },
  {
    title: "الحلقة الثالثة: أخطاء الطعام في الإعلانات",
    description: "كيف يتحول إعلان الطعام إلى كاركة كوميدية",
    src: "/audio/episode3.mp3",
    duration: "3:00", // ← غير إلى 3:00
    date: "2024-01-29"
  }
];

  // مصادر الفيديو
  const videoSources = [
    {
      title: "إعلان سيارة ينتهي بكارثة كوميدية",
      description: "شاهد كيف تحول إعلان سيارة فاخرة إلى موقف مضحك",
      src: "/videos/car-ad-fail.mp4",
      duration: "0:45",
    },
    {
      title: "فشل ذريع في إعلان طعام",
      description: "عندما يتحول العرض التقديمي للطعام إلى فوضى",
      src: "/videos/food-ad-fail.mp4",
      duration: "1:20",
    },
  ]

  // معرض الصور
  const galleryImages = [
    {
      alt: "إعلان مضحك لشخص يرتدي زي حيوان كرتوني",
      src: "/images/gallery1.jpg",
      category: "أزياء",
    },
    {
      alt: "إعلان طعام بحصص غير واقعية",
      src: "/images/gallery2.jpg",
      category: "طعام",
    },
    {
      alt: "فشل إعلان سيارة كوميدي",
      src: "/images/gallery3.jpg",
      category: "سيارات",
    },
  ]

  // الإحصائيات
  const stats = [
    { number: "50+", label: "حلقة بودكاست" },
    { number: "100K+", label: "مستمع" },
    { number: "500+", label: "إعلان تم تحليله" },
    { number: "25+", label: "ضيف شرف" },
  ]

  /**
   * Toggles the playback of the audio.
   */
  const togglePlayback = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play().catch((error) => {
          console.error("Error playing audio:", error)
        })
      }
      setIsPlaying(!isPlaying)
    }
  }

  /**
   * Handles the time update event of the audio player.
   */
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  /**
   * Handles the loaded metadata event of the audio player.
   */
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
    }
  }

  /**
   * Handles the volume change event of the volume slider.
   * @param {React.ChangeEvent<HTMLInputElement>} e - The event object.
   */
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number.parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  /**
   * Handles the change of the audio source.
   * @param {number} index - The index of the new audio source.
   */
  const handleAudioSourceChange = (index: number) => {
    setCurrentAudioIndex(index)
    setIsPlaying(false)
    setCurrentTime(0)
  }

  /**
   * Formats the time in seconds to a string in the format "mm:ss".
   * @param {number} time - The time in seconds.
   * @returns {string} The formatted time string.
   */
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  // تأثير لتحديث مصدر الصوت عند تغيير الحلقة
  React.useEffect(() => {
    if (audioRef.current) {
      // استخدام ملف صوتي تجريبي أو رابط خارجي
      audioRef.current.src = "https://www.soundjay.com/button/button-1.mp3"
      audioRef.current.load()
    }
  }, [currentAudioIndex])

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-100 font-sans">
      {/* التنقل */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-blue-600">أخطاء الإعلانات</div>
            <div className="flex gap-6">
              <button
                onClick={() => setActiveTab("episodes")}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === "episodes" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                الحلقات
              </button>
              <button
                onClick={() => setActiveTab("videos")}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === "videos" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                الفيديوهات
              </button>
              <button
                onClick={() => setActiveTab("gallery")}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === "gallery" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                المعرض
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* الهيدر الرئيسي */}
      <header className="text-center py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <h1 className="text-5xl font-bold mb-4">بودكاست أخطاء الإعلانات</h1>
        <h2 className="text-2xl mb-8">سبب كل الانهيارات الكوميدية في عالم التسويق</h2>
        <div className="w-32 h-1 bg-white mx-auto rounded-full mb-8"></div>
        <p className="text-xl max-w-2xl mx-auto leading-relaxed">
          رحلة شيقة في عالم الإعلانات الفاشلة واللحظات الكوميدية التي جعلت من هذه الإعلانات أساطير تروى
        </p>
      </header>

      {/* الإحصائيات */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto p-6">
        {/* مشغل الصوت الرئيسي */}
        <Card className="mb-12 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-green-500 to-blue-500 text-white text-center py-6">
            <CardTitle className="text-2xl">استمع إلى البودكاست</CardTitle>
            <p className="text-white/90 mt-2">اختر الحلقة واضغط تشغيل</p>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex flex-col items-center gap-6">
              {/* اختيار الحلقة */}
              <div className="w-full mb-4">
                <label className="block text-lg font-medium mb-3 text-right text-gray-700">اختر الحلقة:</label>
                <select
                  value={currentAudioIndex}
                  onChange={(e) => handleAudioSourceChange(Number.parseInt(e.target.value))}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl text-right text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                >
                  {audioSources.map((audio, index) => (
                    <option key={index} value={index}>
                      {audio.title} - {audio.duration}
                    </option>
                  ))}
                </select>
              </div>

              {/* معلومات الحلقة */}
              <div className="w-full bg-gray-50 p-6 rounded-xl text-right">
                <h3 className="text-xl font-bold text-blue-600 mb-2">{audioSources[currentAudioIndex].title}</h3>
                <p className="text-gray-600 mb-2">{audioSources[currentAudioIndex].description}</p>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>المدة: {audioSources[currentAudioIndex].duration}</span>
                  <span>تاريخ النشر: {audioSources[currentAudioIndex].date}</span>
                </div>
              </div>

              {/* عناصر التحكم */}
              <div className="flex items-center gap-4">
                <Button
                  onClick={togglePlayback}
                  className="w-20 h-20 rounded-full text-2xl transition-all hover:scale-110 shadow-lg"
                  aria-label={isPlaying ? "إيقاف البودكاست" : "تشغيل البودكاست"}
                  variant={isPlaying ? "secondary" : "default"}
                >
                  {isPlaying ? "⏸️" : "▶️"}
                </Button>
              </div>

              {/* شريط التقدم */}
              <div className="w-full space-y-3">
                <div className="flex justify-between text-lg text-gray-600 font-medium">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all"
                    style={{ width: duration ? `${(currentTime / duration) * 100}%` : "0%" }}
                  ></div>
                </div>
              </div>

              {/* التحكم في الصوت */}
              <div className="w-full flex items-center gap-4">
                <span className="text-2xl">🔊</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-600"
                />
                <span className="text-lg font-medium text-gray-600 min-w-12">{Math.round(volume * 100)}%</span>
              </div>

              <audio
                ref={audioRef}
                onEnded={() => setIsPlaying(false)}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                className="hidden"
              >
                <source src="https://www.soundjay.com/button/button-1.mp3" type="audio/mpeg" />
                متصفحك لا يدعم عنصر الصوت.
              </audio>
            </div>
          </CardContent>
        </Card>

        {/* المحتوى حسب التبويب النشط */}
        {activeTab === "episodes" && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">جميع الحلقات</h2>
            <div className="grid gap-6">
              {audioSources.map((episode, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl">
                        {index + 1}
                      </div>
                      <div className="flex-1 text-right">
                        <h3 className="text-xl font-bold text-blue-600 mb-2">{episode.title}</h3>
                        <p className="text-gray-600 mb-3">{episode.description}</p>
                        <div className="flex justify-between text-sm text-gray-500">
                          <span>🕒 {episode.duration}</span>
                          <span>📅 {episode.date}</span>
                        </div>
                      </div>
                      <Button onClick={() => handleAudioSourceChange(index)} className="bg-blue-600 hover:bg-blue-700">
                        الاستماع الآن
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "videos" && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">فيديوهات الإعلانات المضحكة</h2>
            <div className="grid gap-8">
              {videoSources.map((video, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3 bg-gray-200 h-48 md:h-auto flex items-center justify-center">
                        <span className="text-gray-500">صورة مصغرة للفيديو</span>
                      </div>
                      <div className="md:w-2/3 p-6 text-right">
                        <h3 className="text-xl font-bold text-blue-600 mb-3">{video.title}</h3>
                        <p className="text-gray-600 mb-4">{video.description}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-500">🕒 {video.duration}</span>
                          <Button className="bg-red-500 hover:bg-red-600">▶ شاهد الفيديو</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "gallery" && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">معرض أخطاء الإعلانات</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-0">
                    <div className="bg-gray-200 h-48 flex items-center justify-center">
                      <span className="text-gray-500">صورة {index + 1}</span>
                    </div>
                    <div className="p-4 text-right">
                      <h3 className="font-bold text-blue-600 mb-2">{image.alt}</h3>
                      <span className="inline-block bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                        {image.category}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* تفاعل الجمهور */}
        <Card className="mt-12">
          <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center py-6">
            <CardTitle className="text-2xl">شاركنا تجربتك!</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6 text-right">
              <p className="text-xl text-gray-700 text-center">ما هو أغرب إعلان شفته في حياتك؟ شاركنا قصتك!</p>
              <div className="space-y-4 max-w-2xl mx-auto">
                <textarea
                  placeholder="اكتب تجربتك مع الإعلانات المضحكة هنا..."
                  className="w-full p-4 border-2 border-gray-200 rounded-xl min-h-[150px] text-right text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                />
                <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-lg py-3 transition-all">
                  إرسال القصة
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* الفوتر */}
      <footer className="bg-gray-800 text-white mt-16 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-2xl font-bold mb-4">بودكاست أخطاء الإعلانات</div>
          <p className="text-gray-400 mb-6">نحول الأخطاء إلى دروس والإحراج إلى ضحك</p>
          <div className="text-gray-500 text-sm">© 2024 بودكاست أخطاء الإعلانات. جميع الحقوق محفوظة.</div>
        </div>
      </footer>
    </div>
  )
}

export default PodcastMistakes
