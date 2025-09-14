import React, { useState, useEffect } from 'react';

const PipelineManagement = () => {
  const [pipelineStatus, setPipelineStatus] = useState(null);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:8000';

  const fetchPipelineStatus = async () => {
    try {
      console.log('Fetching pipeline status...');
      const response = await fetch(`${API_URL}/pipeline/status`);
      if (response.ok) {
        const data = await response.json();
        console.log('Pipeline data:', data);
        setPipelineStatus(data);
        setError(null);
      } else {
        throw new Error(`HTTP ${response.status}`);
      }
    } catch (err) {
      console.error('Error:', err);
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchPipelineStatus();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">🤖 Data Pipeline</h1>
      
      {error && (
        <div className="bg-red-50 border border-red-200 p-4 rounded mb-4">
          ⚠️ Hata: {error}
        </div>
      )}

      {pipelineStatus ? (
        <div className="bg-white border rounded p-4">
          <h2 className="text-xl font-semibold mb-4">Pipeline Durumu</h2>
          <div className="space-y-2">
            <p>
              Durum: {pipelineStatus.pipeline_active ? (
                <span className="text-green-600">✅ Aktif</span>
              ) : (
                <span className="text-red-600">❌ Durmuş</span>
              )}
            </p>
            <p>Son Kontrol: {new Date(pipelineStatus.last_check).toLocaleString('tr-TR')}</p>
            
            {pipelineStatus.scheduled_jobs && (
              <div className="mt-4">
                <h3 className="font-medium mb-2">Zamanlanmış İşler:</h3>
                {pipelineStatus.scheduled_jobs.map((job, idx) => (
                  <div key={idx} className="bg-gray-50 p-2 rounded mb-2">
                    <div className="font-medium">{job.name}</div>
                    <div className="text-sm text-gray-600">{job.next_run}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2">Yükleniyor...</p>
        </div>
      )}
    </div>
  );
};

export default PipelineManagement;

// Simple UI components
const Card = ({ className = '', children, ...props }) => (
  <div className={`bg-white shadow-md rounded-lg border p-4 ${className}`} {...props}>
    {children}
  </div>
);

const CardHeader = ({ className = '', children, ...props }) => (
  <div className={`border-b pb-2 mb-4 ${className}`} {...props}>
    {children}
  </div>
);

const CardTitle = ({ className = '', children, ...props }) => (
  <h3 className={`text-lg font-semibold ${className}`} {...props}>
    {children}
  </h3>
);

const CardContent = ({ className = '', children, ...props }) => (
  <div className={`${className}`} {...props}>
    {children}
  </div>
);

const Button = ({ className = '', children, variant = 'default', ...props }) => {
  const baseClasses = "px-4 py-2 rounded font-medium";
  const variantClasses = {
    default: "bg-blue-500 text-white hover:bg-blue-600",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50"
  };
  
  return (
    <button 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

const Badge = ({ className = '', children, variant = 'default', ...props }) => {
  const baseClasses = "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium";
  const variantClasses = {
    default: "bg-gray-100 text-gray-800",
    success: "bg-green-100 text-green-800",
    destructive: "bg-red-100 text-red-800",
    secondary: "bg-blue-100 text-blue-800"
  };
  
  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
};

const Alert = ({ className = '', children, ...props }) => (
  <div className={`border rounded-lg p-4 ${className}`} {...props}>
    {children}
  </div>
);

const AlertDescription = ({ className = '', children, ...props }) => (
  <div className={`text-sm ${className}`} {...props}>
    {children}
  </div>
);

const API_URL = 'http://localhost:8000';

const PipelineManagement = () => {
  const [pipelineStatus, setPipelineStatus] = useState(null);
  const [logs, setLogs] = useState([]);
  const [blacklistStats, setBlacklistStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pipeline status'u getir
  const fetchPipelineStatus = async () => {
    try {
      console.log('Fetching pipeline status from:', `${API_URL}/pipeline/status`);
      const response = await fetch(`${API_URL}/pipeline/status`);
      console.log('Response status:', response.status);
      if (response.ok) {
        const data = await response.json();
        console.log('Pipeline status data:', data);
        setPipelineStatus(data);
        setError(null);
      } else {
        throw new Error(`Pipeline status alınamadı: ${response.status}`);
      }
    } catch (err) {
      console.error('Pipeline status error:', err);
      setError(err.message);
    }
  };

  // Pipeline log'larını getir
  const fetchLogs = async () => {
    try {
      console.log('Fetching logs from:', `${API_URL}/pipeline/logs?limit=20`);
      const response = await fetch(`${API_URL}/pipeline/logs?limit=20`);
      console.log('Logs response status:', response.status);
      if (response.ok) {
        const data = await response.json();
        console.log('Logs data:', data);
        setLogs(data.logs);
      }
    } catch (err) {
      console.error('Log getirme hatası:', err);
    }
  };

  // Blacklist istatistiklerini getir
  const fetchBlacklistStats = async () => {
    try {
      console.log('Fetching blacklist stats from:', `${API_URL}/pipeline/blacklist-stats`);
      const response = await fetch(`${API_URL}/pipeline/blacklist-stats`);
      console.log('Blacklist stats response status:', response.status);
      if (response.ok) {
        const data = await response.json();
        console.log('Blacklist stats data:', data);
        setBlacklistStats(data);
      }
    } catch (err) {
      console.error('Blacklist stats hatası:', err);
    }
  };

  // Pipeline başlat
  const startPipeline = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/pipeline/start`, {
        method: 'POST'
      });
      if (response.ok) {
        await fetchPipelineStatus();
        setError(null);
      } else {
        throw new Error('Pipeline başlatılamadı');
      }
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  // Pipeline durdur
  const stopPipeline = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/pipeline/stop`, {
        method: 'POST'
      });
      if (response.ok) {
        await fetchPipelineStatus();
        setError(null);
      } else {
        throw new Error('Pipeline durdurulamadı');
      }
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  // Manuel güncelleme
  const manualUpdate = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/pipeline/manual-update`, {
        method: 'POST'
      });
      if (response.ok) {
        const data = await response.json();
        alert(`Manuel güncelleme tamamlandı!\n${data.message}\nYeni entry: ${data.total_new_entries}`);
        await fetchPipelineStatus();
        await fetchLogs();
        await fetchBlacklistStats();
      } else {
        throw new Error('Manuel güncelleme başarısız');
      }
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  // Component mount edildiğinde verileri yükle
  useEffect(() => {
    fetchPipelineStatus();
    fetchLogs();
    fetchBlacklistStats();
    
    // Otomatik güncelleme geçici olarak devre dışı - debug için
    // Her 30 saniyede otomatik güncelleme
    // const interval = setInterval(() => {
    //   fetchPipelineStatus();
    //   fetchLogs();
    //   fetchBlacklistStats();
    // }, 30000);
    
    // return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">🤖 Otomatik Data Pipeline</h1>
        <div className="flex gap-2">
          <Button
            onClick={fetchPipelineStatus}
            variant="outline"
            size="sm"
            disabled={loading}
          >
            🔄 Yenile
          </Button>
        </div>
      </div>

      {error && (
        <Alert className="border-red-200 bg-red-50">
          <AlertDescription className="text-red-700">
            ⚠️ {error}
          </AlertDescription>
        </Alert>
      )}

      {/* Pipeline Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            🗄️ Pipeline Durumu
          </CardTitle>
        </CardHeader>
        <CardContent>
          {pipelineStatus ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge 
                    variant={pipelineStatus.pipeline_active ? "success" : "secondary"}
                    className={pipelineStatus.pipeline_active ? "bg-green-100 text-green-800" : ""}
                  >
                    {pipelineStatus.pipeline_active ? (
                      <>
                        ✅ Aktif
                      </>
                    ) : (
                      <>
                        ❌ Durmuş
                      </>
                    )}
                  </Badge>
                  <span className="text-sm text-gray-600">
                    Son kontrol: {new Date(pipelineStatus.last_check).toLocaleString('tr-TR')}
                  </span>
                </div>
                
                <div className="flex gap-2">
                  {!pipelineStatus.pipeline_active ? (
                    <Button
                      onClick={startPipeline}
                      disabled={loading}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      ▶️ Başlat
                    </Button>
                  ) : (
                    <Button
                      onClick={stopPipeline}
                      disabled={loading}
                      variant="destructive"
                    >
                      ⏸️ Durdur
                    </Button>
                  )}
                  
                  <Button
                    onClick={manualUpdate}
                    disabled={loading}
                    variant="outline"
                  >
                    🔄 Manuel Güncelle
                  </Button>
                </div>
              </div>

              {/* Scheduled Jobs */}
              {pipelineStatus.scheduled_jobs && pipelineStatus.scheduled_jobs.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    ⏰ Zamanlanmış İşler
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {pipelineStatus.scheduled_jobs.map((job, idx) => (
                      <div key={idx} className="p-3 border rounded-lg bg-gray-50">
                        <div className="font-medium text-sm">{job.name}</div>
                        <div className="text-xs text-gray-600">
                          Sonraki çalışma: {job.next_run}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Pipeline durumu yükleniyor...</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Blacklist Stats */}
      {blacklistStats && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              📊 Otomatik Blacklist İstatistikleri
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Blacklist Breakdown */}
              <div>
                <h4 className="font-medium mb-3">Kaynak Bazında Veriler</h4>
                <div className="space-y-2">
                  {blacklistStats.blacklist_breakdown.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 border rounded">
                      <div>
                        <span className="font-medium">{item.type}</span>
                        <span className="text-sm text-gray-600 ml-2">({item.source})</span>
                      </div>
                      <Badge variant="secondary">{item.count}</Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Entries */}
              <div>
                <h4 className="font-medium mb-3">Son Eklenen Veriler</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {blacklistStats.recent_entries.map((entry, idx) => (
                    <div key={idx} className="p-2 border rounded text-sm">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-xs">{entry.value}</span>
                        <Badge variant="outline" className="text-xs">{entry.type}</Badge>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {entry.source} • {new Date(entry.discovered).toLocaleDateString('tr-TR')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Logs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            📈 Son Güncelleme Log'ları
          </CardTitle>
        </CardHeader>
        <CardContent>
          {logs.length > 0 ? (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {logs.map((log, idx) => (
                <div 
                  key={idx} 
                  className={`p-3 border rounded-lg ${
                    log.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        {log.success ? (
                          <span className="text-green-600">✅</span>
                        ) : (
                          <span className="text-red-600">❌</span>
                        )}
                        <span className="font-medium">{log.source}</span>
                        <Badge variant="outline" className="text-xs">
                          {log.execution_time}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {new Date(log.update_time).toLocaleString('tr-TR')}
                      </div>
                      {log.error_message && (
                        <div className="text-sm text-red-600 mt-1">
                          Hata: {log.error_message}
                        </div>
                      )}
                    </div>
                    <div className="text-right text-sm">
                      <div className="text-green-600">+{log.new_entries} yeni</div>
                      {log.updated_entries > 0 && (
                        <div className="text-blue-600">~{log.updated_entries} güncellendi</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-gray-600">
              Henüz log bulunamadı
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PipelineManagement;
