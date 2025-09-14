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
