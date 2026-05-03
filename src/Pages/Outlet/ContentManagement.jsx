import { useState } from "react";

const generateModules = () => {
  const titles = [
    { title: "Vocal Foundations", titleBn: "ভোকাল ফাউন্ডেশন", videos: 2, assessments: 1, status: null },
    { title: "Consonant Clarity", titleBn: "ব্যজনবর্ণের স্পষ্টতা", videos: 2, assessments: 1, status: null },
    { title: "Vowel Mastery", titleBn: "স্বরবর্ণ দক্ষতা", videos: 0, assessments: 0, status: "DRAFT" },
    { title: "Sentence Rhythm", titleBn: "বাক্যের ছন্দ", videos: 3, assessments: 1, status: null },
    { title: "Stress & Intonation", titleBn: "জোর ও সুর", videos: 2, assessments: 1, status: null },
    { title: "Connected Speech", titleBn: "সংযুক্ত বক্তৃতা", videos: 1, assessments: 1, status: null },
    { title: "Linking Sounds", titleBn: "সংযুক্ত শব্দ", videos: 2, assessments: 1, status: null },
    { title: "Word Stress Patterns", titleBn: "শব্দ চাপের ধরন", videos: 3, assessments: 2, status: null },
    { title: "Minimal Pairs", titleBn: "ন্যূনতম জুটি", videos: 2, assessments: 1, status: null },
    { title: "Fluency Building", titleBn: "প্রবাহমানতা নির্মাণ", videos: 2, assessments: 1, status: null },
    { title: "Rhythm Practice", titleBn: "ছন্দ অনুশীলন", videos: 1, assessments: 1, status: "DRAFT" },
    { title: "Tone & Expression", titleBn: "সুর ও প্রকাশ", videos: 2, assessments: 1, status: null },
    { title: "Accent Reduction", titleBn: "উচ্চারণ হ্রাস", videos: 3, assessments: 1, status: null },
    { title: "Public Speaking", titleBn: "জনসম্মুখে বক্তৃতা", videos: 2, assessments: 2, status: null },
    { title: "Final Assessment", titleBn: "চূড়ান্ত মূল্যায়ন", videos: 1, assessments: 3, status: "DRAFT" },
  ];
  return titles.map((t, i) => ({ id: i + 1, day: `Day ${i + 1}`, ...t }));
};

const modules = generateModules();

const dayDetailData = {
  videos: [
    {
      id: 1,
      title: "Introduction to English Phonetics",
      titleBn: "ইংরেজি ধ্বনিতত্ত্বের ভূমিকা",
      duration: "12:45",
      preview: true,
      status: "PUBLISHED",
      bg: "#2d4a6b",
    },
    {
      id: 2,
      title: "Breathing Techniques for Clear Speech",
      titleBn: null,
      duration: "08:30",
      preview: false,
      status: "DRAFT",
      bg: "#3d5a7a",
    },
  ],
  assessment: {
    title: "Day 1 Review Quiz",
    titleBn: "দিন ১ পর্যালোচনা কুইজ",
    questions: 15,
    audio: 1,
    status: "ACTIVE",
  },
};

function VideoThumbnail({ bg, duration }) {
  return (
    <div
      className="relative flex-shrink-0 w-[80px] h-[52px] sm:w-[90px] sm:h-[58px] rounded-lg overflow-hidden flex items-end justify-end"
      style={{ background: bg }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/25 flex items-center justify-center">
          <svg width="10" height="12" viewBox="0 0 10 12" fill="white">
            <path d="M1 1l8 5-8 5V1z" />
          </svg>
        </div>
      </div>
      <span className="relative z-10 m-1 bg-black/70 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">
        {duration}
      </span>
    </div>
  );
}

function Badge({ type, children }) {
  const classes = {
    published: "bg-blue-100 text-blue-700",
    draft: "bg-gray-100 text-gray-500 border border-gray-200",
    active: "bg-emerald-100 text-emerald-800",
  };
  return (
    <span className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-semibold tracking-wide ${classes[type]}`}>
      {children}
    </span>
  );
}

function SidebarModule({ mod, isSelected, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`rounded-xl p-3 pb-2.5 cursor-pointer transition-all duration-150 mb-2.5
        ${isSelected
          ? "bg-blue-100 border-2 border-blue-300"
          : "bg-white border-2 border-transparent hover:border-blue-100"
        }`}
    >
      <div className="flex items-start gap-2">
        <span className="text-gray-400 mt-0.5 flex-shrink-0">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
            <circle cx="3" cy="4" r="1.2" /><circle cx="3" cy="7" r="1.2" /><circle cx="3" cy="10" r="1.2" />
            <circle cx="7" cy="4" r="1.2" /><circle cx="7" cy="7" r="1.2" /><circle cx="7" cy="10" r="1.2" />
          </svg>
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1">
            <span className="text-[12.5px] font-bold text-gray-900 leading-snug break-words">
              {mod.day}: {mod.title}
              {mod.titleBn && (
                <span className="block font-normal text-gray-700">({mod.titleBn})</span>
              )}
            </span>
            {mod.status && <Badge type="draft">{mod.status}</Badge>}
          </div>
          <p className="mt-1.5 text-[11.5px] text-gray-500">
            {mod.videos} Videos • {mod.assessments} Assessment
          </p>
          <button className="mt-2 p-0 bg-transparent border-none text-blue-600 hover:text-blue-800 font-semibold text-[12px] cursor-pointer flex items-center gap-0.5 transition-colors">
            MANAGE →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ContentManagement() {
  const [selectedModule, setSelectedModule] = useState(1);
  const [showModuleList, setShowModuleList] = useState(false); // mobile toggle
  const selected = modules.find((m) => m.id === selectedModule);
  const detail = dayDetailData;

  return (
    <div className="min-h-screen bg-[#dce8f5] px-3 sm:px-6 py-5 sm:py-7 font-sans">

      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <h1 className="text-lg sm:text-[22px] font-bold text-gray-900">Course Contents</h1>
        <button className="flex items-center gap-1.5 bg-[#1084B9] hover:bg-blue-700 text-white text-[12px] sm:text-[13px] font-semibold px-3 sm:px-4 py-2 rounded-lg transition-colors cursor-pointer">
          <span className="text-base leading-none">+</span>
          <span className="hidden sm:inline">ADD MODULE</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>

      {/* ── Mobile: toggle module list button ── */}
      <button
        onClick={() => setShowModuleList(!showModuleList)}
        className="lg:hidden w-full flex items-center justify-between bg-white border border-blue-200 rounded-xl px-4 py-3 mb-3 text-sm font-semibold text-blue-700 shadow-sm"
      >
        <span>📚 {selected.day}: {selected.title}</span>
        <span className="text-gray-400 text-lg">{showModuleList ? "▲" : "▼"}</span>
      </button>

      {/* ── Main Layout ── */}
      <div className="flex flex-col lg:flex-row gap-4 items-start">

        {/* Sidebar — full width on mobile (collapsible), fixed width on desktop */}
        <div
          className={`w-full lg:w-[215px] lg:flex-shrink-0 lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto lg:pr-1
            lg:scrollbar-thin lg:scrollbar-thumb-blue-300 lg:scrollbar-track-blue-50
            ${showModuleList ? "block" : "hidden lg:block"}`}
        >
          {modules.map((mod) => (
            <SidebarModule
              key={mod.id}
              mod={mod}
              isSelected={selectedModule === mod.id}
              onClick={() => {
                setSelectedModule(mod.id);
                setShowModuleList(false); // collapse on mobile after selection
              }}
            />
          ))}
        </div>

        {/* ── Detail Panel ── */}
        <div className="w-full flex-1 bg-white rounded-2xl p-4 sm:p-6 min-h-[440px]">

          {/* Currently Editing */}
          <p className="text-[11px] text-gray-500 font-medium uppercase tracking-wide mb-1">
            CURRENTLY EDITING
          </p>

          {/* Title + Edit button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">
              {selected.day}: {selected.title}
            </h2>
            <button className="self-start sm:self-auto bg-[#1084B9] hover:bg-blue-700 text-white text-[13px] font-semibold px-4 py-2 rounded-lg cursor-pointer transition-colors whitespace-nowrap">
              EDIT DETAILS
            </button>
          </div>

          <hr className="border-gray-200 mb-4 sm:mb-5" />

          {/* ── Lesson Videos ── */}
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2 text-[14px] sm:text-[15px] font-bold text-gray-900">
              <span className="text-blue-600 text-lg">▶</span>
              Lesson Videos
            </div>
            <button className="bg-transparent border border-gray-300 hover:border-gray-400 text-gray-700 text-[11px] sm:text-[12.5px] font-semibold px-2.5 sm:px-3.5 py-1.5 rounded-lg cursor-pointer transition-colors">
              + ADD VIDEO
            </button>
          </div>

          {/* Video cards */}
          <div className="flex flex-col gap-2.5 mb-6">
            {detail.videos.map((video) => (
              <div
                key={video.id}
                className="flex items-center gap-3 sm:gap-3.5 border border-gray-200 rounded-xl px-3 sm:px-3.5 py-3"
              >
                <VideoThumbnail bg={video.bg} duration={video.duration} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 leading-snug">
                    {video.title}
                    {video.titleBn && (
                      <span className="block font-normal text-gray-700">({video.titleBn})</span>
                    )}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className="flex items-center gap-1 text-[11px] sm:text-[11.5px] text-gray-500">
                      {video.preview ? (
                        <>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                            <path d="M6 2C3.8 2 2 3.8 2 6s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 6.5c-1.4 0-2.5-1.1-2.5-2.5S4.6 3.5 6 3.5 8.5 4.6 8.5 6 7.4 8.5 6 8.5z" />
                          </svg>
                          Preview Enabled
                        </>
                      ) : (
                        <>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                            <path d="M2 6s1.5-3 4-3 4 3 4 3-1.5 3-4 3-4-3-4-3z" opacity=".3" />
                            <line x1="2" y1="2" x2="10" y2="10" stroke="currentColor" strokeWidth="1.5" />
                          </svg>
                          No Preview
                        </>
                      )}
                    </span>
                    <span className="text-gray-300">•</span>
                    <Badge type={video.status === "PUBLISHED" ? "published" : "draft"}>
                      {video.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Daily Assessment ── */}
          <div className="flex items-center gap-2 text-[14px] sm:text-[15px] font-bold text-gray-900 mb-3.5">
            <span>📋</span> Daily Assessment
          </div>

          {/* Assessment card */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-gray-200 rounded-xl px-4 py-3.5">
            <div>
              <p className="text-sm font-semibold text-gray-900">
                {detail.assessment.title} ({detail.assessment.titleBn})
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {detail.assessment.questions} Multiple Choice Questions • {detail.assessment.audio} Audio Submission
              </p>
              <div className="mt-2">
                <Badge type="active">{detail.assessment.status}</Badge>
              </div>
            </div>
            <button className="self-start sm:self-auto flex-shrink-0 bg-sky-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-[11.5px] font-bold px-3.5 py-2.5 rounded-lg cursor-pointer text-center leading-snug transition-colors whitespace-nowrap">
              MANAGE<br />ASSESSMENT
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}