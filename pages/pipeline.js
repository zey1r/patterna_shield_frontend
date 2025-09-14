import React from 'react';
import Head from 'next/head';
import DataPipeline from '../components/DataPipeline';

export default function Pipeline() {
  return (
    <>
      <Head>
        <title>Patterna Shield - Data Pipeline</title>
        <meta name="description" content="Otomatik veri güncelleme sistemi" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-white flex items-center">
                🛡️ Patterna Shield
                <span className="ml-3 text-sm bg-purple-600/30 px-3 py-1 rounded-full">Data Pipeline</span>
              </h1>
              
              <div className="flex items-center gap-4">
                <a 
                  href="/" 
                  className="text-purple-300 hover:text-white flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  💬 Mesaj Analizi
                </a>
                <div className="text-sm text-purple-300">
                  Autonomous system management
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl m-4 shadow-2xl border border-white/20">
            <DataPipeline />
          </div>
        </div>
      </div>
    </>
  );
}
