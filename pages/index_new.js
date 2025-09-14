import React, { useState } from 'react';
import Head from 'next/head';

export default function Home() {
  const [showApp, setShowApp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [includeWebSearch, setIncludeWebSearch] = useState(true);
  
  const [formData, setFormData] = useState({
    message: '',
    sender: ''
  });

  const exampleData = {
    message: 'ACİL! 0555 123 4567 numarasını ara. TR33 0006 1005 1978 6001 2345 23 IBAN\'ına 1000 TL gönder. sahtesite.com/login',
    sender: '+90 555 999 8877'
  };

  const riskLabels = {
    high_risk: 'Yüksek Risk',
    medium_risk: 'Orta Risk',
    low_risk: 'Düşük Risk'
  };

  const riskColors = {
    high_risk: 'bg-red-100 border-red-300 text-red-800',
    medium_risk: 'bg-yellow-100 border-yellow-300 text-yellow-800',
    low_risk: 'bg-green-100 border-green-300 text-green-800'
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    // Mesaj analizi için sadece mesaj ve gönderen bilgisi
    const dataToSend = {
      message: formData.message,
      sender: formData.sender || null,
      include_web_search: includeWebSearch
    };

    // Mesaj boş olamaz
    if (!formData.message || formData.message.trim() === '') {
      alert('Lütfen mesaj içeriği girin.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:8001/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      });

      if (!response.ok) {
        const errorData = await response.text();
        console.error('API Error:', response.status, errorData);
        throw new Error(`Analiz sırasında hata oluştu (${response.status}): ${errorData}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Error:', error);
      alert('Analiz sırasında hata oluştu: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const fillExample = () => {
    setFormData({
      message: exampleData.message,
      sender: exampleData.sender
    });
  };

  // Landing Page Component
  const LandingPage = () => {
    return (
      <>
        <Head>
          <title>Patterna Shield - Akıllı Mesaj Analiz Sistemi</title>
          <meta name="description" content="AI destekli mesaj analizi ile dolandırıcılık tespiti" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          {/* Navigation */}
          <nav className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex items-center">
                  <h1 className="text-2xl font-bold text-white">🛡️ Patterna Shield</h1>
                </div>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setShowApp(true)}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Analiz Başlat
                  </button>
                </div>
              </div>
            </div>
          </nav>

          {/* Hero Section */}
          <div className="relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
              <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:pb-28 xl:pb-32">
                <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                  <div className="sm:text-center lg:text-left">
                    <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                      <span className="block xl:inline">Akıllı Mesaj</span>{' '}
                      <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 xl:inline">
                        Analiz Sistemi
                      </span>
                    </h1>
                    <p className="mt-3 text-base text-gray-300 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                      SMS/WhatsApp mesajlarınızı yapıştırın, sistem otomatik olarak telefon, IBAN, email ve URL'leri tespit edip dolandırıcılık riskini analiz etsin.
                    </p>
                    <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                      <div className="rounded-md shadow">
                        <button
                          onClick={() => setShowApp(true)}
                          className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 md:py-4 md:text-lg md:px-10 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                          🚀 Mesaj Analizi Başlat
                        </button>
                      </div>
                    </div>
                  </div>
                </main>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="py-12 bg-white/5 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="lg:text-center">
                <h2 className="text-base text-purple-400 font-semibold tracking-wide uppercase">Özellikler</h2>
                <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                  Otomatik Tespit & Analiz
                </p>
                <p className="mt-4 max-w-2xl text-xl text-gray-300 lg:mx-auto">
                  Mesajınızı yapıştırın, gerisini sistem otomatik halleder
                </p>
              </div>

              <div className="mt-10">
                <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-x-8 md:gap-y-10">
                  <div className="relative group">
                    <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-r from-purple-500 to-blue-500 text-white text-2xl shadow-lg group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300">
                      📱
                    </div>
                    <p className="ml-16 text-lg leading-6 font-medium text-white">Telefon Tespiti</p>
                    <p className="mt-2 ml-16 text-base text-gray-300">
                      Mesajdaki tüm telefon numaralarını otomatik tespit edip analiz eder
                    </p>
                  </div>

                  <div className="relative group">
                    <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-r from-purple-500 to-blue-500 text-white text-2xl shadow-lg group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300">
                      🏦
                    </div>
                    <p className="ml-16 text-lg leading-6 font-medium text-white">IBAN Analizi</p>
                    <p className="mt-2 ml-16 text-base text-gray-300">
                      TR IBAN formatındaki hesap numaralarını bulup risk analizi yapar
                    </p>
                  </div>

                  <div className="relative group">
                    <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-r from-purple-500 to-blue-500 text-white text-2xl shadow-lg group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300">
                      🌐
                    </div>
                    <p className="ml-16 text-lg leading-6 font-medium text-white">URL Kontrolü</p>
                    <p className="mt-2 ml-16 text-base text-gray-300">
                      Şüpheli web siteleri ve phishing linklerini tespit eder
                    </p>
                  </div>

                  <div className="relative group">
                    <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-r from-purple-500 to-blue-500 text-white text-2xl shadow-lg group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300">
                      🔍
                    </div>
                    <p className="ml-16 text-lg leading-6 font-medium text-white">Pattern Analizi</p>
                    <p className="mt-2 ml-16 text-base text-gray-300">
                      Dolandırıcılık kelimelerini ve aciliyet temalarını tespit eder
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };

  // Main App Component
  const MainApp = () => {
    return (
      <>
        <Head>
          <title>Patterna Shield - Mesaj Analizi</title>
          <meta name="description" content="Akıllı mesaj analiz sistemi" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>

        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          {/* Header */}
          <div className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white flex items-center">
                  🛡️ Patterna Shield
                  <span className="ml-3 text-sm bg-purple-600/30 px-3 py-1 rounded-full">Mesaj Analizi</span>
                </h1>
                <button
                  onClick={() => setShowApp(false)}
                  className="text-purple-300 hover:text-white transition-colors"
                >
                  ← Ana Sayfa
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 py-8">
            {/* Analysis Form */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 mb-8">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">
                💬 Akıllı Mesaj Analizi
              </h2>

              {/* Web Search Toggle */}
              <div className="mb-6 flex items-center justify-center">
                <label className="flex items-center cursor-pointer">
                  <span className="mr-3 text-purple-300">🌐 Web Araması</span>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={includeWebSearch}
                      onChange={(e) => setIncludeWebSearch(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                  </div>
                </label>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Kompakt Mesaj Analiz Formu */}
                <div className="space-y-4">
                  {/* Mesaj İçeriği - Ana Alan */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-purple-300">
                      💬 Mesaj İçeriği (SMS/WhatsApp/Email)
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({...prev, message: e.target.value}))}
                      placeholder="ACİL! 0555 123 4567 numarasını ara. TR33 0006 1005 1978 6001 2345 23 IBAN'ına 1000 TL gönder..."
                      rows={6}
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-purple-300/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-purple-300/70 transition-all duration-300 resize-none"
                    />
                    <p className="text-xs text-purple-300/70">
                      💡 Sistem otomatik olarak telefon, IBAN, email ve URL'leri tespit edip analiz edecek
                    </p>
                  </div>

                  {/* Gönderen Bilgisi - Küçük Alan */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-purple-300">
                        📞 Gönderen (Opsiyonel)
                      </label>
                      <input
                        type="text"
                        value={formData.sender}
                        onChange={(e) => setFormData(prev => ({...prev, sender: e.target.value}))}
                        placeholder="+90 555 999 8877 veya İsim"
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-purple-300/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-purple-300/70 transition-all duration-300"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={fillExample}
                        className="w-full px-4 py-3 bg-green-600/20 hover:bg-green-600/30 border border-green-400/30 rounded-xl text-green-300 transition-all duration-300 text-sm font-medium"
                      >
                        📝 Örnek Mesaj Doldur
                      </button>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-6 border-t border-purple-300/30">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 min-w-[180px] bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-8 rounded-xl hover:from-purple-700 hover:to-pink-700 focus:ring-4 focus:ring-purple-300 transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Analiz Ediliyor...
                      </span>
                    ) : (
                      '🔍 Mesaj Analiz Et'
                    )}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setFormData({message: '', sender: ''})}
                    className="px-6 py-4 border border-red-400/30 text-red-300 bg-red-600/20 rounded-xl hover:bg-red-600/30 transition-all duration-300 font-medium backdrop-blur-sm"
                  >
                    🗑️ Temizle
                  </button>
                </div>

                {/* Info Box */}
                <div className="bg-purple-900/30 border border-purple-400/30 rounded-xl p-4 backdrop-blur-sm">
                  <div className="flex items-start">
                    <div className="text-purple-300 mr-3 mt-1">💡</div>
                    <div>
                      <h4 className="text-purple-200 font-semibold mb-2 text-lg">💫 Akıllı Mesaj Analizi</h4>
                      <p className="text-purple-300 text-sm leading-relaxed">
                        🎯 Mesajınızı yapıştırın, sistem otomatik olarak telefon, IBAN, email ve URL'leri tespit eder.<br/>
                        📊 Her tespit edilen bilgi ayrı ayrı analiz edilir ve risk değerlendirmesi yapılır.<br/>
                        🔍 Dolandırıcılık pattern'leri, aciliyet temaları ve şüpheli içerikler tespit edilir.
                      </p>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            {/* Results */}
            {result && (
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="mr-3">📊</span>
                  Analiz Sonuçları
                </h2>
                
                {/* Analysis Results */}
                {result.analysis && (
                  <div className="space-y-6">
                    {/* Analyzed Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {Object.entries(result.analysis).map(([key, value]) => {
                        if (key === 'overall_risk' || key === 'summary') return null;
                        
                        return (
                          <div key={key} className={`p-4 rounded-xl border-2 ${riskColors[value.risk_level] || 'bg-gray-100 border-gray-300 text-gray-800'} hover:shadow-md transition-shadow`}>
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold capitalize">
                                {key.includes('_') ? key.replace('_', ' ') : key}
                              </h4>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                value.risk_level === 'high_risk' ? 'bg-red-200 text-red-800' :
                                value.risk_level === 'medium_risk' ? 'bg-yellow-200 text-yellow-800' :
                                'bg-green-200 text-green-800'
                              }`}>
                                {riskLabels[value.risk_level]}
                              </span>
                            </div>
                            <p className="text-sm">{value.details}</p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Overall Risk */}
                    {result.analysis.overall_risk && (
                      <div className={`p-6 rounded-xl border-2 ${riskColors[result.analysis.overall_risk.risk_level]} text-center`}>
                        <h3 className="text-xl font-bold mb-2">Genel Risk Değerlendirmesi</h3>
                        <div className="flex items-center justify-center mb-4">
                          <span className={`px-4 py-2 rounded-full text-lg font-bold ${
                            result.analysis.overall_risk.risk_level === 'high_risk' ? 'bg-red-200 text-red-800' :
                            result.analysis.overall_risk.risk_level === 'medium_risk' ? 'bg-yellow-200 text-yellow-800' :
                            'bg-green-200 text-green-800'
                          }`}>
                            {riskLabels[result.analysis.overall_risk.risk_level]}
                          </span>
                        </div>
                        <p className="text-base">{result.analysis.overall_risk.details}</p>
                      </div>
                    )}

                    {/* Summary */}
                    {result.analysis.summary && (
                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                        <h4 className="font-semibold text-blue-800 mb-2">📝 Özet</h4>
                        <p className="text-blue-700 text-sm">{result.analysis.summary}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </>
    );
  };

  return showApp ? <MainApp /> : <LandingPage />;
}
