import { useState } from 'react';

export default function Home() {
  const [inputType, setInputType] = useState('phone');
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [includeWebSearch, setIncludeWebSearch] = useState(true);

  // PDF Format için yeni state
  const [pdfInputs, setPdfInputs] = useState({
    url: '',
    phone: '',
    company_name: '',
    email: '',
    message: '',
    iban: ''
  });

  // Detaylı kontrol için state'ler (artık PDF'te birleşik)
  const [detailedInputs, setDetailedInputs] = useState({
    phones: [''],
    emails: [''],
    domains: [''],
    companies: [''],
    smsText: ''
  });

  const placeholders = {
    phone: '+9053...',
    email: 'mail@example.com',
    domain: 'www.ornek.com',
    sms: 'SMS mesajının tam metnini buraya yazın...',
    company: 'Şirket adını yazın...',
    pdf: 'Patterna Shield - Kapsamlı analiz için tüm alanları doldurun...'
  };

  const typeLabels = {
    phone: 'Telefon Numarası',
    email: 'E-posta Adresi',
    domain: 'Web Sitesi (Domain)',
    sms: 'SMS Mesajı',
    company: 'Şirket İsmi',
    pdf: 'Patterna Shield'
  };

  const statusLabels = {
    high_risk: 'Yüksek Risk',
    medium_risk: 'Orta Risk',
    low_risk: 'Düşük Risk'
  };

  const statusColors = {
    high_risk: 'bg-red-100 border-red-300 text-red-800',
    medium_risk: 'bg-yellow-100 border-yellow-300 text-yellow-800',
    low_risk: 'bg-green-100 border-green-300 text-green-800'
  };

  const statusBadgeColors = {
    high_risk: 'bg-red-500 text-white',
    medium_risk: 'bg-yellow-500 text-white',
    low_risk: 'bg-green-500 text-white'
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setError('');

    try {
      let response;
      
      if (inputType === 'pdf') {
        // Patterna Shield - hem detaylı hem PDF verilerini topla
        const requestData = {
          url: detailedInputs.domains.filter(d => d.trim()).length > 0 ? detailedInputs.domains.filter(d => d.trim())[0] : '',
          phone: detailedInputs.phones.filter(p => p.trim()).length > 0 ? detailedInputs.phones.filter(p => p.trim())[0] : '',
          email: detailedInputs.emails.filter(e => e.trim()).length > 0 ? detailedInputs.emails.filter(e => e.trim())[0] : '',
          company: detailedInputs.companies.filter(c => c.trim()).length > 0 ? detailedInputs.companies.filter(c => c.trim())[0] : '',
          message: detailedInputs.smsText,
          iban: pdfInputs.iban
        };

        response = await fetch('http://localhost:8000/analyze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestData)
        });
      } else if (inputType === 'phone') {
        response = await fetch('http://localhost:8000/check-phone', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            phone_number: inputValue,
            include_web_search: includeWebSearch
          })
        });
      } else if (inputType === 'email') {
        response = await fetch('http://localhost:8000/check-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: inputValue,
            include_web_search: includeWebSearch
          })
        });
      } else if (inputType === 'domain') {
        response = await fetch('http://localhost:8000/check-domain', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            domain: inputValue,
            include_web_search: includeWebSearch
          })
        });
      } else if (inputType === 'sms') {
        response = await fetch('http://localhost:8000/check-sms', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: inputValue
          })
        });
      } else if (inputType === 'company') {
        response = await fetch('http://localhost:8000/check-company', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            company_name: inputValue,
            include_web_search: includeWebSearch
          })
        });
      }

      if (response.ok) {
        const data = await response.json();
        setResult(data);
      } else {
        const errorData = await response.json();
        setError(errorData.detail || 'Bir hata oluştu');
      }
    } catch (error) {
      setError('Bağlantı hatası: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Detaylı kontrol helper fonksiyonları
  const addDetailedInput = (type) => {
    setDetailedInputs(prev => ({
      ...prev,
      [type]: [...prev[type], '']
    }));
  };

  const removeDetailedInput = (type, index) => {
    setDetailedInputs(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const updateDetailedInput = (type, index, value) => {
    setDetailedInputs(prev => ({
      ...prev,
      [type]: prev[type].map((item, i) => i === index ? value : item)
    }));
  };

  const updateDetailedSMS = (value) => {
    setDetailedInputs(prev => ({
      ...prev,
      smsText: value
    }));
  };

  // Feedback fonksiyonu
  const submitFeedback = async (isCorrect) => {
    if (!result.session_id) return;
    
    try {
      const response = await fetch('http://localhost:8000/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: result.session_id,
          is_correct: isCorrect
        })
      });
      
      if (response.ok) {
        alert(isCorrect ? 'Geri bildiriminiz kaydedildi. Teşekkürler!' : 'Geri bildiriminiz kaydedildi. Bu tür durumları iyileştirmek için çalışacağız.');
      }
    } catch (error) {
      console.error('Feedback gönderilemedi:', error);
    }
  };

  const getRiskScoreColor = (score) => {
    if (score >= 70) return 'text-red-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🛡️ Dolandırıcılık Kontrol Sistemi
          </h1>
          <p className="text-gray-600">
            Telefon numarası, e-posta adresi, web siteleri, SMS mesajları veya kapsamlı analiz yapın
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Kontrol Edilecek Bilgi Türü
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {Object.entries(typeLabels).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setInputType(key);
                      setInputValue('');
                      setResult(null);
                      setError('');
                      if (key === 'pdf') {
                        setDetailedInputs({
                          phones: [''],
                          emails: [''],
                          domains: [''],
                          companies: [''],
                          smsText: ''
                        });
                        setPdfInputs({
                          url: '',
                          phone: '',
                          email: '',
                          company: '',
                          message: '',
                          iban: ''
                        });
                      }
                    }}
                    className={`p-3 text-sm font-medium rounded-lg border-2 transition-all ${
                      inputType === key
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {(['phone', 'email', 'domain', 'company'].includes(inputType) || inputType === 'pdf') && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={includeWebSearch}
                    onChange={(e) => setIncludeWebSearch(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-blue-900">
                    🌐 Web Araması Dahil Et (Şikayetvar, Dolandırıcı.org vb.)
                  </span>
                </label>
                <p className="text-xs text-blue-700 mt-1 ml-7">
                  Bu seçenek aktifken girilen bilgiler internet sitelerinde aranacak ve şikayet kontrolü yapılacaktır.
                </p>
              </div>
            )}

            {inputType === 'pdf' ? (
              <div className="space-y-6">
                <div className="text-center text-gray-600 mb-4">
                  🛡️ <strong>Patterna Shield - Kapsamlı Analiz</strong><br/>
                  <span className="text-sm">İstediğiniz alanları doldurabilirsiniz. Çoklu giriş için + butonlarını kullanın.</span>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">🌐 URL / Web Siteleri</label>
                    <button
                      type="button"
                      onClick={() => addDetailedInput('domains')}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                    >
                      + Ekle
                    </button>
                  </div>
                  {detailedInputs.domains.map((domain, index) => (
                    <div key={index} className="flex mb-2">
                      <input
                        type="text"
                        value={domain}
                        onChange={(e) => updateDetailedInput('domains', index, e.target.value)}
                        placeholder="https://ornek.com"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        disabled={loading}
                      />
                      {detailedInputs.domains.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeDetailedInput('domains', index)}
                          className="px-3 py-2 bg-red-100 text-red-700 rounded-r-lg hover:bg-red-200"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">📞 Telefon Numaraları</label>
                    <button
                      type="button"
                      onClick={() => addDetailedInput('phones')}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                    >
                      + Ekle
                    </button>
                  </div>
                  {detailedInputs.phones.map((phone, index) => (
                    <div key={index} className="flex mb-2">
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => updateDetailedInput('phones', index, e.target.value)}
                        placeholder="+905555555555"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        disabled={loading}
                      />
                      {detailedInputs.phones.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeDetailedInput('phones', index)}
                          className="px-3 py-2 bg-red-100 text-red-700 rounded-r-lg hover:bg-red-200"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">📧 E-posta Adresleri</label>
                    <button
                      type="button"
                      onClick={() => addDetailedInput('emails')}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                    >
                      + Ekle
                    </button>
                  </div>
                  {detailedInputs.emails.map((email, index) => (
                    <div key={index} className="flex mb-2">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => updateDetailedInput('emails', index, e.target.value)}
                        placeholder="abc@xyz.com"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        disabled={loading}
                      />
                      {detailedInputs.emails.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeDetailedInput('emails', index)}
                          className="px-3 py-2 bg-red-100 text-red-700 rounded-r-lg hover:bg-red-200"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">🏢 Şirket İsimleri</label>
                    <button
                      type="button"
                      onClick={() => addDetailedInput('companies')}
                      className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                    >
                      + Ekle
                    </button>
                  </div>
                  {detailedInputs.companies.map((company, index) => (
                    <div key={index} className="flex mb-2">
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => updateDetailedInput('companies', index, e.target.value)}
                        placeholder="ABC Teknoloji"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        disabled={loading}
                      />
                      {detailedInputs.companies.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeDetailedInput('companies', index)}
                          className="px-3 py-2 bg-red-100 text-red-700 rounded-r-lg hover:bg-red-200"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">📱 SMS / Mesaj İçeriği</label>
                  <textarea
                    value={detailedInputs.smsText}
                    onChange={(e) => updateDetailedSMS(e.target.value)}
                    placeholder="IBAN TRXX... şüpheli mesaj içeriği yazın"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows="3"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">🏦 IBAN</label>
                  <input
                    type="text"
                    value={pdfInputs.iban}
                    onChange={(e) => setPdfInputs(prev => ({...prev, iban: e.target.value}))}
                    placeholder="TR123456789012345678901234"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={loading}
                  />
                </div>
              </div>
            ) : (
              <div>
                <label htmlFor="inputValue" className="block text-sm font-medium text-gray-700 mb-2">
                  {typeLabels[inputType]}
                </label>
                {inputType === 'sms' ? (
                  <textarea
                    id="inputValue"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={placeholders[inputType]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    rows="4"
                    disabled={loading}
                  />
                ) : (
                  <input
                    id="inputValue"
                    type={inputType === 'email' ? 'email' : 'text'}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={placeholders[inputType]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    disabled={loading}
                  />
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 focus:ring-4 focus:ring-blue-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Kontrol ediliyor...
                </div>
              ) : (
                'Kontrol Et'
              )}
            </button>
          </form>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {result && (
          <div className={`border-2 rounded-2xl p-6 ${statusColors[result.status] || 'bg-gray-100 border-gray-300 text-gray-800'}`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Kontrol Sonucu</h2>
              {result.status && (
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusBadgeColors[result.status] || 'bg-gray-500 text-white'}`}>
                  {statusLabels[result.status] || 'Analiz Tamamlandı'}
                </span>
              )}
            </div>
            
            {result.session_id && (
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-600">Oturum ID: </span>
                <span className="text-sm font-mono text-gray-800">{result.session_id}</span>
              </div>
            )}
            
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Risk Skoru:</span>
                <span className={`text-2xl font-bold ${getRiskScoreColor(result.risk_score)}`}>
                  {result.risk_score}/100
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full transition-all ${
                    result.risk_score >= 70 ? 'bg-red-500' :
                    result.risk_score >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${result.risk_score}%` }}
                ></div>
              </div>
            </div>

            {(result.url_score !== undefined || result.phone_score !== undefined || 
              result.email_score !== undefined || result.company_score !== undefined || 
              result.message_score !== undefined || result.iban_score !== undefined) && (
              <div className="mb-6">
                <h3 className="font-medium mb-3 text-gray-800">Detaylı Skorlar:</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {result.url_score !== undefined && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">URL Skoru</div>
                      <div className={`text-lg font-bold ${
                        result.url_score >= 70 ? 'text-red-600' :
                        result.url_score >= 40 ? 'text-yellow-600' : 'text-green-600'
                      }`}>{result.url_score}%</div>
                    </div>
                  )}
                  {result.phone_score !== undefined && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Telefon Skoru</div>
                      <div className={`text-lg font-bold ${
                        result.phone_score >= 70 ? 'text-red-600' :
                        result.phone_score >= 40 ? 'text-yellow-600' : 'text-green-600'
                      }`}>{result.phone_score}%</div>
                    </div>
                  )}
                  {result.email_score !== undefined && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">E-posta Skoru</div>
                      <div className={`text-lg font-bold ${
                        result.email_score >= 70 ? 'text-red-600' :
                        result.email_score >= 40 ? 'text-yellow-600' : 'text-green-600'
                      }`}>{result.email_score}%</div>
                    </div>
                  )}
                  {result.company_score !== undefined && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Şirket Skoru</div>
                      <div className={`text-lg font-bold ${
                        result.company_score >= 70 ? 'text-red-600' :
                        result.company_score >= 40 ? 'text-yellow-600' : 'text-green-600'
                      }`}>{result.company_score}%</div>
                    </div>
                  )}
                  {result.message_score !== undefined && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Mesaj Skoru</div>
                      <div className={`text-lg font-bold ${
                        result.message_score >= 70 ? 'text-red-600' :
                        result.message_score >= 40 ? 'text-yellow-600' : 'text-green-600'
                      }`}>{result.message_score}%</div>
                    </div>
                  )}
                  {result.iban_score !== undefined && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">IBAN Skoru</div>
                      <div className={`text-lg font-bold ${
                        result.iban_score >= 70 ? 'text-red-600' :
                        result.iban_score >= 40 ? 'text-yellow-600' : 'text-green-600'
                      }`}>{result.iban_score}%</div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {result.highlighted_risks && result.highlighted_risks.length > 0 && (
              <div className="mb-6">
                <h3 className="font-medium mb-3 text-gray-800">🚨 Öne Çıkan Riskler:</h3>
                <div className="space-y-2">
                  {result.highlighted_risks.map((risk, index) => (
                    <div key={index} className="flex items-start p-3 bg-red-50 border border-red-200 rounded-lg">
                      <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      <span className="text-red-800">{risk}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.session_id && (
              <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-medium mb-3 text-gray-800">📝 Geri Bildirim</h3>
                <p className="text-sm text-gray-600 mb-3">Bu analiz sonucu size yardımcı oldu mu? Geri bildiriminiz sistemi geliştirmemize yardımcı olur.</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => submitFeedback(true)}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    👍 Doğru
                  </button>
                  <button
                    onClick={() => submitFeedback(false)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                  >
                    👎 Yanlış
                  </button>
                </div>
              </div>
            )}

            {result.explanation && result.explanation.length > 0 && (
              <div>
                <h3 className="font-medium mb-3">Detaylı Açıklama:</h3>
                <ul className="space-y-2">
                  {result.explanation.map((explanation, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>{explanation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.web_search_results && !result.web_search_results.error && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-3 text-gray-800">🌐 Web Arama Sonuçları</h3>
                
                {result.web_search_results.total_complaints > 0 ? (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <span className="font-medium">Toplam Şikayet: </span>
                      <span className={`font-bold ${
                        result.web_search_results.total_complaints > 5 ? 'text-red-600' :
                        result.web_search_results.total_complaints > 2 ? 'text-yellow-600' : 'text-orange-600'
                      }`}>
                        {result.web_search_results.total_complaints}
                      </span>
                    </div>
                    
                    {result.web_search_results.sites && result.web_search_results.sites.map((site, index) => (
                      <div key={index} className="border-l-4 border-blue-400 pl-4">
                        <div className="font-medium text-sm text-blue-800">{site.site}</div>
                        {site.complaints && site.complaints.length > 0 && (
                          <ul className="mt-1 space-y-1">
                            {site.complaints.slice(0, 2).map((complaint, idx) => (
                              <li key={idx} className="text-xs text-gray-600">
                                • {complaint.title.length > 80 ? complaint.title.substring(0, 80) + '...' : complaint.title}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-green-600">
                    ✅ Web aramalarında şikayet bulunamadı
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Bu sistem bilgilendirme amaçlıdır. Kesin sonuçlar için uzman görüşü alın.</p>
        </div>
      </div>
    </div>
  );
}
