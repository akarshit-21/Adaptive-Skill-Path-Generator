import React, { useState } from 'react';

// Using inline SVGs to avoid dependencies, but treating them like standard SaaS icons
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 hover:text-gray-700 cursor-pointer"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
const SpinnerIcon = () => <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>;
const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;

export default function App() {
  const [topic, setTopic] = useState("React.js and Tailwind");
  const [duration, setDuration] = useState("4 Weeks");
  const [level, setLevel] = useState("Intermediate");
  const [timelineData, setTimelineData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalContent, setModalContent] = useState("");
  const [modalTitle, setModalTitle] = useState("");

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setTimelineData([]);
    try {
      const response = await fetch('/api/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, duration, level })
      });
      const data = await response.json();
      if (data.roadmap) {
        setTimelineData(data.roadmap);
      } else {
        alert("Failed to generate roadmap. Please try again.");
      }
    } catch (error) {
      console.error("Error generating roadmap:", error);
      alert("An error occurred while communicating with the server.");
    }
    setLoading(false);
  };

  const handleViewModule = async (item) => {
    setModalTitle(item.title);
    setModalContent("");
    setModalOpen(true);
    setModalLoading(true);

    try {
      const response = await fetch('/api/module', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, title: item.title, description: item.description })
      });
      const data = await response.json();
      if (data.content) {
        setModalContent(data.content);
      } else {
        setModalContent("<p class='text-red-500'>Failed to load module content.</p>");
      }
    } catch (error) {
      setModalContent("<p class='text-red-500'>Error requesting module content from the AI server.</p>");
    }
    setModalLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">

      {/* Top Navigation Bar: Typical SaaS layout */}
      <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center font-bold outline outline-2 outline-blue-100 rounded shadow-sm text-sm">
            AP
          </div>
          <span className="font-bold text-lg text-gray-800 tracking-tight">AdaptivePath</span>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-5 text-sm font-semibold text-gray-500">
            <a href="#" className="text-gray-900 border-b-2 border-blue-600 py-1">Dashboard</a>
            <a href="#" className="hover:text-gray-900 transition-colors">My Roadmaps</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Library</a>
          </div>
          <div className="flex items-center gap-4">
            <BellIcon />
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-200 to-gray-300 border border-gray-300 cursor-pointer shadow-sm"></div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Create New Roadmap</h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">Specify your learning goals below to generate a new structured path.</p>
        </div>

        {/* Form Container */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Target Skill / Topic</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm font-medium text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all shadow-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Time Available</label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm font-medium text-gray-800 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all shadow-sm bg-white cursor-pointer"
              >
                <option value="2 Weeks">2 Weeks</option>
                <option value="4 Weeks">4 Weeks</option>
                <option value="8 Weeks">8 Weeks</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Current Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm font-medium text-gray-800 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all shadow-sm bg-white cursor-pointer"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end border-t border-gray-100 pt-5">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className={`bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-colors focus:ring-4 focus:ring-blue-100 outline-none flex items-center gap-2 ${loading ? 'opacity-75 cursor-not-allowed' : ''}`}
            >
              {loading && <SpinnerIcon />}
              {loading ? 'Generating...' : 'Generate Detailed Plan'}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {timelineData.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Your Current Roadmap</h2>
              <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">AI Generated</span>
            </div>

            <div className="space-y-4">
              {timelineData.map((item, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row gap-5 hover:border-gray-300 transition-colors shadow-sm">

                  {/* Visual indicator for week */}
                  <div className="sm:w-28 flex-shrink-0 flex items-start pt-1">
                    <span className="inline-block bg-gray-100 text-gray-700 text-xs font-bold px-2.5 py-1.5 rounded border border-gray-200 uppercase tracking-widest outline outline-2 outline-white shadow-sm">
                      {item.week}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600 mb-5 leading-relaxed font-medium">
                      {item.description}
                    </p>

                    {/* Action buttons */}
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => handleViewModule(item)}
                        className="text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 font-bold px-3 py-1.5 rounded-md transition-colors border border-transparent hover:border-blue-100"
                      >
                        View Module &rarr;
                      </button>
                      <button
                        onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(topic + ' ' + item.title)}`, '_blank')}
                        className="text-sm text-gray-500 hover:text-gray-800 hover:bg-gray-50 font-semibold px-3 py-1.5 rounded-md transition-colors border border-transparent hover:border-gray-200"
                      >
                        Resources
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* AI Module Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900 bg-opacity-50 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">{modalTitle}</h3>
              <button
                onClick={() => setModalOpen(false)}
                className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-1.5 rounded-md transition-colors"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              {modalLoading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <SpinnerIcon className="!text-blue-600 !h-8 !w-8 mb-4 inline-block" />
                  <p className="text-gray-500 font-medium">Gemini is writing this lesson...</p>
                </div>
              ) : (
                <div
                  className="prose prose-blue max-w-none text-gray-700 prose-headings:font-bold prose-headings:text-gray-900 prose-a:text-blue-600 space-y-4"
                  dangerouslySetInnerHTML={{ __html: modalContent }}
                />
              )}
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-100 text-right">
              <button
                onClick={() => setModalOpen(false)}
                className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-5 py-2 rounded-lg text-sm font-semibold shadow-sm transition-colors"
              >
                Close Lesson
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
