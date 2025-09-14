import React, { useState } from 'react';
import Head from 'next/head';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [includeWebSearch, setIncludeWebSearch] = useState(true);
  
  const [formData, setFormData] = useState({
    message: '',
    sender: ''
  });

  const [rateLimitInfo, setRateLimitInfo] = useState({
    remaining: 20,
    used: 0,
    limit: 20
  });

  const exampleData = {
    message: 'ACİL! 0555 123 4567 numarasını ara. TR33 0006 1005 1978 6001 2345 23 IBAN ına 1000 TL gönder. sahtesite.com/login',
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

    const dataToSend = {
      message: formData.message,
      sender_phone: formData.sender
    };

    if (!formData.message || formData.message.trim() === '') {
      alert('Lütfen mesaj içeriği girin.');
      setLoading(false);
      return;
    }

    if (!formData.sender || formData.sender.trim() === '') {
      alert('Lütfen gönderen bilgisini girin.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/analyze_comprehensive_message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      });

      // Rate limit header'larını oku
      const remaining = response.headers.get('X-RateLimit-Remaining');
      const used = response.headers.get('X-RateLimit-Used');
      const limit = response.headers.get('X-RateLimit-Limit');
      
      if (remaining !== null) {
        setRateLimitInfo({
          remaining: parseInt(remaining),
          used: parseInt(used),
          limit: parseInt(limit)
        });
      }

      if (!response.ok) {
        const errorData = await response.json();
        
        if (response.status === 429) {
          // Rate limit exceeded
          throw new Error(`❌ Günlük limit doldu! ${errorData.message}`);
        }
        
        throw new Error(`Analiz sırasında hata oluştu (${response.status}): ${JSON.stringify(errorData)}`);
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

  return (
    <>
      <Head>
        <title>Patterna Shield - Mesaj Analizi</title>
        <meta name="description" content="Akıllı mesaj analiz sistemi" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-white flex items-center">
                🛡️ Patterna Shield
                <span className="ml-3 text-sm bg-purple-600/30 px-3 py-1 rounded-full">Mesaj Analizi</span>
              </h1>
              
              <div className="flex items-center gap-4">
                <a 
                  href="/pipeline" 
                  className="text-purple-300 hover:text-white flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  🤖 Data Pipeline
                </a>
                <div className="text-sm text-purple-300">
                  Real-time fraud detection
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">
              💬 Akıllı Mesaj Analizi
            </h2>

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

            {/* Rate Limit Indicator */}
            <div className="mb-6 p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-300/30">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">📊 Günlük Kullanım</h3>
                  <p className="text-gray-300">
                    <span className="font-bold text-blue-400">{rateLimitInfo.used}</span> / {rateLimitInfo.limit} analiz kullanıldı
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-400">{rateLimitInfo.remaining}</div>
                  <div className="text-sm text-gray-400">kalan analiz</div>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="mt-3 w-full bg-gray-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    rateLimitInfo.remaining > 10 ? 'bg-green-500' : 
                    rateLimitInfo.remaining > 5 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${(rateLimitInfo.used / rateLimitInfo.limit) * 100}%` }}
                ></div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-purple-300">
                    💬 Mesaj İçeriği (SMS/WhatsApp/Email)
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({...prev, message: e.target.value}))}
                    placeholder="ACİL! 0555 123 4567 numarasını ara. TR33 0006 1005 1978 6001 2345 23 IBAN ına 1000 TL gönder..."
                    rows={6}
                    required
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-purple-300/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-purple-300/70 transition-all duration-300 resize-none"
                  />
                  <p className="text-xs text-purple-300/70">
                    💡 Sistem otomatik olarak telefon, IBAN, email ve URL leri tespit edip analiz edecek
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-purple-300">
                      📞 Gönderen
                    </label>
                    <input
                      type="text"
                      value={formData.sender}
                      onChange={(e) => setFormData(prev => ({...prev, sender: e.target.value}))}
                      placeholder="+90 555 999 8877 veya İsim"
                      required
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

              <div className="bg-purple-900/30 border border-purple-400/30 rounded-xl p-4 backdrop-blur-sm">
                <div className="flex items-start">
                  <div className="text-purple-300 mr-3 mt-1">💡</div>
                  <div>
                    <h4 className="text-purple-200 font-semibold mb-2 text-lg">💫 Akıllı Mesaj Analizi</h4>
                    <p className="text-purple-300 text-sm leading-relaxed">
                      🎯 Mesajınızı yapıştırın, sistem otomatik olarak telefon, IBAN, email ve URL leri tespit eder.<br/>
                      📊 Her tespit edilen bilgi ayrı ayrı analiz edilir ve risk değerlendirmesi yapılır.<br/>
                      🔍 Dolandırıcılık patternleri, aciliyet temaları ve şüpheli içerikler tespit edilir.
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {result && (
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-3">📊</span>
                Analiz Sonuçları
              </h2>
              
              {result.analysis && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(result.analysis).map(([key, value]) => {
                      if (key === 'overall_risk' || key === 'summary') return null;
                      
                      // Array ise her elemanı ayrı göster
                      if (Array.isArray(value)) {
                        return value.map((item, index) => (
                          <div key={`${key}_${index}`} className={`p-4 rounded-xl border-2 ${riskColors[item.risk_level] || 'bg-gray-100 border-gray-300 text-gray-800'} hover:shadow-md transition-shadow`}>
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold capitalize">
                                {key} {index + 1}
                              </h4>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                item.risk_level === 'high_risk' ? 'bg-red-200 text-red-800' :
                                item.risk_level === 'medium_risk' ? 'bg-yellow-200 text-yellow-800' :
                                'bg-green-200 text-green-800'
                              }`}>
                                {riskLabels[item.risk_level]}
                              </span>
                            </div>
                            <p className="text-sm">{item.details || item.explanation}</p>
                          </div>
                        ));
                      }
                      
                      // Tek eleman ise normal göster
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
                          <p className="text-sm">{value.details || value.explanation}</p>
                        </div>
                      );
                    })}
                  </div>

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
}
