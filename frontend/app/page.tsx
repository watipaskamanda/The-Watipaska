"use client";
import { useEffect, useState } from "react";

interface Stats {
  total_players: number;
  total_goals: number;
  total_assists: number;
  avg_age: number;
}

interface Player {
  Player: string;
  Squad: string;
  Performance_Gls: number;
  Performance_Ast: number;
}

export default function Home() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [topScorers, setTopScorers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:5000/api/stats").then(res => res.json()),
      fetch("http://localhost:5000/api/players/top-scorers").then(res => res.json())
    ])
      .then(([statsData, scorersData]) => {
        setStats(statsData);
        setTopScorers(scorersData);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="flex min-h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Premier League 2024-2025</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm">Total Players</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats?.total_players}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm">Total Goals</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats?.total_goals}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm">Total Assists</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats?.total_assists}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm">Avg Age</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats?.avg_age}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Top 10 Scorers</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300">Rank</th>
                  <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300">Player</th>
                  <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300">Squad</th>
                  <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300">Goals</th>
                  <th className="text-left py-3 px-4 text-gray-700 dark:text-gray-300">Assists</th>
                </tr>
              </thead>
              <tbody>
                {topScorers.map((player, idx) => (
                  <tr key={idx} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-3 px-4 text-gray-900 dark:text-white">{idx + 1}</td>
                    <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{player.Player}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{player.Squad}</td>
                    <td className="py-3 px-4 text-gray-900 dark:text-white">{player.Performance_Gls}</td>
                    <td className="py-3 px-4 text-gray-900 dark:text-white">{player.Performance_Ast}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
