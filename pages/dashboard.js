// pages/dashboard.js
import React from 'react'
import { useRouter } from 'next/router'

export default function DashboardPage() {
  const router = useRouter()

  return (
    <main className="p-8">
      <h1 className="text-2xl mb-4">ダッシュボード</h1>
      <p className="mb-6">
        ここで結果の確認やインタビューの開始ができます。
      </p>

      <div className="space-x-4">
        {/* 面接を始めるボタン */}
        <button
          onClick={() => router.push('/interview')}
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          面接を始める
        </button>

        {/* 結果を見るボタン */}
        <button
          onClick={() => router.push('/results')}
          className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
        >
          結果を見る
        </button>
      </div>
    </main>
  )
}