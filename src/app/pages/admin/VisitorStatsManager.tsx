import React, { useState } from 'react';
import { RefreshCw, Users, TrendingUp, Calendar, Plus, Edit3, Clock, AlertCircle } from 'lucide-react';
import { useAdmin } from '../../contexts/AdminContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Badge } from '../../components/ui/badge';
import { Alert, AlertDescription } from '../../components/ui/alert';

export function VisitorStatsManager() {
  const { visitorStats, updateVisitorStats, refreshStats, addActivityLog, addVisitor, resetDailyStats } = useAdmin();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editStats, setEditStats] = useState(visitorStats);

  const handleSaveStats = () => {
    updateVisitorStats(editStats);
    setIsEditDialogOpen(false);
    addActivityLog('Statistik pengunjung diperbarui manual', 'Admin');
  };

  const handleAddVisitors = (period: keyof typeof visitorStats, amount: number) => {
    if (period === 'today' && !visitorStats.isOpen) {
      addActivityLog(`Gagal menambah pengunjung - Taman sedang tutup`, 'Admin');
      return;
    }
    
    const newStats = { ...visitorStats };
    if (typeof newStats[period] === 'number') {
      (newStats[period] as number) += amount;
      updateVisitorStats({ [period]: newStats[period] });
    }
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('id-ID', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getNextResetTime = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    return tomorrow.toLocaleString('id-ID');
  };

  const statsCards = [
    {
      title: 'Hari Ini',
      value: visitorStats.today,
      key: 'today' as keyof typeof visitorStats,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      description: `Reset otomatis setiap hari jam 00:00`
    },
    {
      title: 'Minggu Ini',
      value: visitorStats.thisWeek,
      key: 'thisWeek' as keyof typeof visitorStats,
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      description: `Reset otomatis setiap Senin jam 00:00`
    },
    {
      title: 'Bulan Ini',
      value: visitorStats.thisMonth,
      key: 'thisMonth' as keyof typeof visitorStats,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      description: `Reset otomatis setiap tanggal 1 jam 00:00`
    },
    {
      title: 'Tahun Ini',
      value: visitorStats.thisYear,
      key: 'thisYear' as keyof typeof visitorStats,
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      description: `Reset otomatis setiap 1 Januari jam 00:00`
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Manajemen Statistik Pengunjung</h2>
        <div className="flex gap-2">
          <Button onClick={refreshStats} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Button onClick={resetDailyStats} variant="outline" size="sm" className="text-red-600">
            Reset Hari Ini
          </Button>
          <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Edit3 className="h-4 w-4 mr-2" />
                Edit Manual
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Statistik Pengunjung</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="today">Pengunjung Hari Ini</Label>
                  <Input
                    id="today"
                    type="number"
                    value={editStats.today}
                    onChange={(e) => setEditStats({...editStats, today: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <Label htmlFor="thisWeek">Pengunjung Minggu Ini</Label>
                  <Input
                    id="thisWeek"
                    type="number"
                    value={editStats.thisWeek}
                    onChange={(e) => setEditStats({...editStats, thisWeek: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <Label htmlFor="thisMonth">Pengunjung Bulan Ini</Label>
                  <Input
                    id="thisMonth"
                    type="number"
                    value={editStats.thisMonth}
                    onChange={(e) => setEditStats({...editStats, thisMonth: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <Label htmlFor="thisYear">Pengunjung Tahun Ini</Label>
                  <Input
                    id="thisYear"
                    type="number"
                    value={editStats.thisYear}
                    onChange={(e) => setEditStats({...editStats, thisYear: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                    Batal
                  </Button>
                  <Button onClick={handleSaveStats}>
                    Simpan
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Status Taman */}
      <Card className={`border-2 ${visitorStats.isOpen ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded-full ${visitorStats.isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
              <div>
                <h3 className="font-semibold text-lg">
                  Status Taman: {visitorStats.isOpen ? 'BUKA' : 'TUTUP'}
                </h3>
                <p className="text-sm text-gray-600">
                  Jam Operasional: {visitorStats.openingTime} - {visitorStats.closingTime}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Waktu Sekarang</div>
              <div className="font-mono text-lg">{getCurrentTime()}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alert untuk sistem otomatis */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          <strong>Sistem Otomatis:</strong> Statistik akan direset otomatis setiap hari jam 00:00. 
          Pengunjung baru akan dihitung otomatis saat taman buka (08:00-17:00).
          Reset berikutnya: {getNextResetTime()}
        </AlertDescription>
      </Alert>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
          const IconComponent = stat.icon;
          const value = typeof visitorStats[stat.key] === 'number' ? visitorStats[stat.key] as number : 0;
          
          return (
            <Card key={stat.key} className="relative overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-full ${stat.bgColor}`}>
                  <IconComponent className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 mb-2">
                  {value.toLocaleString()}
                </div>
                <div className="text-xs text-gray-500 mb-3">
                  {stat.description}
                </div>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAddVisitors(stat.key, 1)}
                    className="text-xs px-2 py-1 h-6"
                    disabled={stat.key === 'today' && !visitorStats.isOpen}
                  >
                    +1
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAddVisitors(stat.key, 5)}
                    className="text-xs px-2 py-1 h-6"
                    disabled={stat.key === 'today' && !visitorStats.isOpen}
                  >
                    +5
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAddVisitors(stat.key, 10)}
                    className="text-xs px-2 py-1 h-6"
                    disabled={stat.key === 'today' && !visitorStats.isOpen}
                  >
                    +10
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Total All Time Card */}
      <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Users className="h-5 w-5 mr-2" />
            Total Pengunjung Sepanjang Masa
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold mb-2">
            {visitorStats.totalAllTime.toLocaleString()}
          </div>
          <Badge variant="secondary" className="bg-white/20 text-white">
            Sejak 1997 (Tidak pernah direset)
          </Badge>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Aksi Cepat</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              variant="outline"
              onClick={() => addVisitor()}
              className="flex flex-col h-20"
              disabled={!visitorStats.isOpen}
            >
              <Plus className="h-5 w-5 mb-1" />
              <span className="text-xs">+1 Pengunjung</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => { for(let i = 0; i < 5; i++) addVisitor(); }}
              className="flex flex-col h-20"
              disabled={!visitorStats.isOpen}
            >
              <Plus className="h-5 w-5 mb-1" />
              <span className="text-xs">+5 Pengunjung</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => { for(let i = 0; i < 10; i++) addVisitor(); }}
              className="flex flex-col h-20"
              disabled={!visitorStats.isOpen}
            >
              <Plus className="h-5 w-5 mb-1" />
              <span className="text-xs">+10 Pengunjung</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => resetDailyStats()}
              className="flex flex-col h-20 text-red-600 hover:text-red-700"
            >
              <RefreshCw className="h-5 w-5 mb-1" />
              <span className="text-xs">Reset Hari Ini</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* System Info */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="pt-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-800">
              <Clock className="h-4 w-4" />
              <span className="text-sm font-medium">
                Sistem Otomatis Aktif
              </span>
            </div>
            <div className="text-xs text-blue-600 space-y-1">
              <p>• Pengunjung dihitung otomatis saat taman buka (08:00-17:00)</p>
              <p>• Reset harian otomatis setiap jam 00:00</p>
              <p>• Reset mingguan setiap Senin jam 00:00</p>
              <p>• Reset bulanan setiap tanggal 1 jam 00:00</p>
              <p>• Reset tahunan setiap 1 Januari jam 00:00</p>
              <p>• Total sepanjang masa tidak pernah direset</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}