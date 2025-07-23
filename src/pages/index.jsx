import { useEffect, useState } from 'react';
import { Send, Lightbulb, Target, Zap, CheckCircle, ArrowRight, Sparkles, Brain, Heart } from 'lucide-react';

const getSolusiFromGroq = async (text) => {
  const res = await fetch('/api/ask-groq', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userInput: text }),
  });

  const data = await res.json();
  return data.reply;
};

export default function Home() {
  const [userInput, setUserInput] = useState("");
  const [reply, setReply] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    setIsLoading(true);
    try {
      const response = await getSolusiFromGroq(userInput);
      setReply(response);
    } catch (error) {
      setReply("Maaf, terjadi kesalahan. Coba lagi ya!");
    }
    setIsLoading(false);
  };

  const formatReply = (text) => {
    if (!text) return null;

    const sections = text.split('\n\n');
    return sections.map((section, index) => {
      if (section.startsWith('**Masalah:**')) {
        return (
          <div key={index} className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg mb-4">
            <h3 className="font-bold text-red-800 mb-2 flex items-center">
              <Target className="w-5 h-5 mr-2" />
              Masalah
            </h3>
            <p className="text-red-700">{section.replace('**Masalah:**', '').trim()}</p>
          </div>
        );
      } else if (section.startsWith('**Solusi:**')) {
        const content = section.replace('**Solusi:**', '').trim();
        const steps = content.split(/\d+\./).filter(step => step.trim());

        return (
          <div key={index} className="bg-emerald-50 border-l-4 border-emerald-400 p-4 rounded-r-lg mb-4">
            <h3 className="font-bold text-emerald-800 mb-3 flex items-center">
              <Lightbulb className="w-5 h-5 mr-2" />
              Solusi
            </h3>
            <div className="space-y-3">
              {steps.map((step, stepIndex) => (
                <div key={stepIndex} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    {stepIndex + 1}
                  </div>
                  <p className="text-emerald-700">{step.trim()}</p>
                </div>
              ))}
            </div>
          </div>
        );
      } else if (section.startsWith('**Tools:**')) {
        const content = section.replace('**Tools:**', '').trim();
        const tools = content.split('•').filter(tool => tool.trim());

        return (
          <div key={index} className="bg-violet-50 border-l-4 border-violet-400 p-4 rounded-r-lg">
            <h3 className="font-bold text-violet-800 mb-3 flex items-center">
              <Zap className="w-5 h-5 mr-2" />
              Tools & Resources
            </h3>
            <div className="grid gap-3">
              {tools.map((tool, toolIndex) => (
                <div key={toolIndex} className="flex items-start space-x-3 p-2 bg-white rounded-lg border border-violet-200">
                  <CheckCircle className="w-4 h-4 text-violet-500 mt-0.5 flex-shrink-0" />
                  <p className="text-violet-700 text-sm">{tool.trim()}</p>
                </div>
              ))}
            </div>
          </div>
        );
      }
      return null;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-indigo-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Gue Butuh Apa
                </h1>
                <p className="text-sm text-gray-600">AI Life Assistant</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
              <Heart className="w-4 h-4 text-red-500" />
              <span>Bantuan hidup yang ramah & cerdas</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Powered by AI, Designed for You</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
            Punya masalah?<br />
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Gue bantu cariin solusi!
            </span>
          </h2>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Dari masalah keuangan, karir, hubungan, sampai skill development -
            ceritain aja masalahmu, nanti gue kasih solusi lengkap dengan tools yang bisa kamu pakai!
          </p>
        </div>

        {/* Main Input Section */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Ceritain masalahmu disini:
              </label>
              <textarea
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Contoh: Gue mau nabung 100 juta tapi gaji cuma 4 juta per bulan, gimana caranya?"
                className="w-full h-32 p-4 border border-gray-300 rounded-xl resize-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-700 placeholder-gray-400"
                disabled={isLoading}
              />

              <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-gray-500">
                  {userInput.length}/500 karakter
                </span>

                <button
                  onClick={handleAsk}
                  disabled={isLoading || !userInput.trim()}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Lagi mikir...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Minta Solusi</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {reply && (
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Solusi untuk masalahmu:</h3>
              </div>

              <div className="prose prose-lg max-w-none">
                {formatReply(reply)}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200">
                <div className="flex items-start space-x-3">
                  <Lightbulb className="w-5 h-5 text-indigo-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-indigo-800 mb-1">Tips Tambahan:</h4>
                    <p className="text-indigo-700 text-sm">
                      Ingat, setiap masalah punya solusi! Yang penting konsisten dan sabar dalam menjalankan rencana.
                      Kalau butuh bantuan lagi atau mau diskusi lebih detail, jangan ragu untuk tanya lagi ya! 💪
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Diagnosis Akurat</h3>
            <p className="text-gray-600">
              AI yang cerdas menganalisis masalahmu dan memberikan diagnosis yang tepat sasaran.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center mb-4">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Solusi Terstruktur</h3>
            <p className="text-gray-600">
              Dapat solusi step-by-step yang mudah diikuti dan praktis untuk diterapkan.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-red-500 rounded-xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Tools & Resources</h3>
            <p className="text-gray-600">
              Rekomendasi aplikasi, template, dan tools konkret yang bisa langsung kamu gunakan.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 rounded-2xl p-8 text-center text-white shadow-2xl">
          <h3 className="text-3xl font-bold mb-4">Siap untuk mengubah hidupmu?</h3>
          <p className="text-xl opacity-90 mb-6">
            Jangan biarkan masalah menggantung. Mulai sekarang dan dapatkan solusi yang kamu butuhkan!
          </p>
          <button
            onClick={() => document.querySelector('textarea').focus()}
            className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-2 mx-auto shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <ArrowRight className="w-5 h-5" />
            <span>Mulai Sekarang</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">© 2025 Gue Butuh Apa - AI Life Assistant</p>
            <p className="text-sm">Dibuat dengan ❤️ untuk membantu menyelesaikan masalah hidup sehari-hari</p>
          </div>
        </div>
      </footer>
    </div>
  );
}