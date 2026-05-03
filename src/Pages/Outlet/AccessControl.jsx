import { useState } from "react";
import { FaLock, FaUnlock } from "react-icons/fa";
import { MdCheckCircle, MdPlayCircleOutline, MdLockOutline } from "react-icons/md";

const initialLessons = [
  { id: 1, title: "Introduction to Syntax", module: "Module 1: Foundations", status: "watched", enabled: true },
  { id: 2, title: "Basic Vocabulary", module: "Module 1: Foundations", status: "unlocked", enabled: true },
  { id: 3, title: "Practice Exercises", module: "Module 1: Foundations", status: "locked", enabled: false },
  { id: 4, title: "Greetings & Salutations", module: "Module 2: Conversation", status: "locked", enabled: false },
  { id: 5, title: "Asking Directions", module: "Module 2: Conversation", status: "locked", enabled: false },
];

export default function AccessControl() {
  const [lessons, setLessons] = useState(initialLessons);

  const toggle = (id) => {
    setLessons((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, enabled: !l.enabled } : l
      )
    );
  };

  const lockAll = () => {
    setLessons((prev) =>
      prev.map((l) => ({ ...l, enabled: false, status: "locked" }))
    );
  };

  const unlockAll = () => {
    setLessons((prev) =>
      prev.map((l) => ({ ...l, enabled: true, status: "unlocked" }))
    );
  };

  return (
    <div className="min-h-screen bg-[#eaf2f9] p-4 sm:p-6 lg:p-8 font-sans">

      {/* Header */}
      <div className="mb-4">
        <h1 className="text-xl sm:text-2xl font-bold text-[#1a2e4a]">Access Control</h1>
        <p className="text-sm text-gray-500">Manage user content visibility and permissions.</p>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search users by name or email..."
          className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm"
        />
      </div>

      {/* Selected User */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-blue-200 rounded-xl p-4 mb-5">
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/40"
            alt="user"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-semibold text-[#1a3a5c] text-sm">Marcus Johnson</p>
            <p className="text-xs text-gray-500">marcus.j@example.com</p>
          </div>
        </div>
        <button className="text-xs border border-blue-200 px-3 py-1.5 rounded-md text-gray-600 hover:bg-gray-50">
          CLEAR SELECTION
        </button>
      </div>

      {/* Permissions Card */}
      <div className="bg-white border border-blue-200 rounded-xl overflow-hidden">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-blue-50 px-4 py-3">
          <h2 className="text-sm font-semibold text-[#1a2e4a]">
            15-Day Curriculum Permissions
          </h2>
          <div className="flex gap-2">
            <button
              onClick={lockAll}
              className="flex items-center gap-1 text-xs bg-white border border-blue-300 px-3 py-1.5 rounded-md text-blue-600 hover:bg-blue-50"
            >
              <FaLock /> LOCK ALL
            </button>
            <button
              onClick={unlockAll}
              className="flex items-center gap-1 text-xs bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700"
            >
              <FaUnlock /> UNLOCK ALL
            </button>
          </div>
        </div>

        {/* Lessons */}
        <div className="divide-y">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="flex items-center justify-between px-4 py-3 flex-wrap gap-3"
            >
              {/* Left */}
              <div className="flex items-start gap-3">
                <div className="text-lg mt-0.5">
                  {lesson.status === "watched" && <MdCheckCircle className="text-green-500" />}
                  {lesson.status === "unlocked" && <MdPlayCircleOutline className="text-blue-500" />}
                  {lesson.status === "locked" && <MdLockOutline className="text-gray-400" />}
                </div>

                <div>
                  <p className="text-sm font-medium text-[#1a3a5c]">
                    Day {lesson.id}: {lesson.title}
                  </p>
                  <p className="text-xs text-gray-500">{lesson.module}</p>
                </div>
              </div>

              {/* Right */}
              <div className="flex items-center gap-3">
                {/* Status badge */}
                <span
                  className={`text-[11px] px-2 py-1 rounded-full font-medium
                  ${
                    lesson.status === "watched"
                      ? "bg-green-100 text-green-600"
                      : lesson.status === "unlocked"
                      ? "bg-blue-100 text-blue-600"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {lesson.status.charAt(0).toUpperCase() + lesson.status.slice(1)}
                </span>

                {/* Toggle */}
                <button
                  onClick={() => toggle(lesson.id)}
                  className={`w-10 h-5 flex items-center rounded-full p-1 transition
                    ${lesson.enabled ? "bg-blue-500" : "bg-gray-300"}`}
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full shadow transform transition
                      ${lesson.enabled ? "translate-x-5" : "translate-x-0"}`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center py-3 bg-blue-50">
          <button className="text-sm text-blue-600 hover:underline">
            Load More
          </button>
        </div>
      </div>
    </div>
  );
}