import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router';
import { 
  LayoutDashboard, 
  TreePine, 
  MapPin, 
  Activity, 
  FileText, 
  Users, 
  Settings, 
  LogOut,
  Plus,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  TrendingUp
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { wildlife, zonas, aktivitass, destinasis } from '../../data/mockData';
import { useAdmin } from '../../contexts/AdminContext';
import { VisitorStatsManager } from './VisitorStatsManager';
import { ArticleManager } from './ArticleManager';

// Dashboard Overview Component
function DashboardOverview() {
  const { visitorStats, activityLogs, articles } = useAdmin();
  
  const stats = [
    { label: 'Total Spesies', value: wildlife.length, icon: TreePine, color: 'text-emerald-600' },
    { label: 'Zona Kawasan', value: zonas.length, icon: MapPin, color: 'text-blue-600' },
    { label: 'Aktivitas Ekowisata', value: aktivitass.length, icon: Activity, color: 'text-purple-600' },
    { label: 'Artikel Blog', value: articles.length, icon: FileText, color: 'text-orange-600' }
  ];

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - time.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Baru saja';
    if (diffInHours < 24) return `${diffInHours} jam yang lalu`;
    return `${Math.floor(diffInHours / 24)} hari yang lalu`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Admin</h1>
        <p className="text-gray-600">Sistem Informasi Taman Nasional Wasur</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <IconComponent className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activities and Visitor Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Aktivitas Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activityLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{log.action}</p>
                    <p className="text-xs text-gray-500">{formatTimeAgo(log.timestamp)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Statistik Pengunjung
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Hari ini</span>
                <span className="font-semibold">{visitorStats.today.toLocaleString()} pengunjung</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Minggu ini</span>
                <span className="font-semibold">{visitorStats.thisWeek.toLocaleString()} pengunjung</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Bulan ini</span>
                <span className="font-semibold">{visitorStats.thisMonth.toLocaleString()} pengunjung</span>
              </div>
              <div className="pt-2 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Total tahun ini</span>
                  <span className="font-bold text-emerald-600">{visitorStats.thisYear.toLocaleString()} pengunjung</span>
                </div>
              </div>
              <Link to="/admin/visitor-stats">
                <Button variant="outline" size="sm" className="w-full mt-4">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Kelola Statistik
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Wildlife Management Component
function WildlifeManagement() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Manajemen Keanekaragaman Hayati</h1>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          <Plus className="h-4 w-4 mr-2" />
          Tambah Spesies
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Spesies</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {wildlife.map((animal, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h3 className="font-semibold">{animal.nama}</h3>
                  <p className="text-sm text-gray-600 italic">{animal.nama_ilmiah}</p>
                  <div className="flex items-center mt-2 space-x-2">
                    <Badge variant={animal.status === 'Dilindungi' ? 'destructive' : 'secondary'}>
                      {animal.status}
                    </Badge>
                    <span className="text-xs text-gray-500">{animal.habitat}</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Zone Management Component
function ZoneManagement() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Manajemen Zona Kawasan</h1>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Tambah Zona
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {zonas.map((zona) => (
          <Card key={zona.id_zona}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{zona.nama_zona}</CardTitle>
                <Badge variant="outline">{zona.tipe_zona}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="text-sm text-gray-600">
                  <strong>Luas:</strong> {zona.luas_zona.toLocaleString()} Ha
                </div>
                <p className="text-sm text-gray-700">{zona.deskripsi}</p>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Content Management Component
function ContentManagement() {
  return <ArticleManager />;
}

// Main Admin Dashboard Component
export function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
    }

    // Set active menu based on current path
    const path = location.pathname.split('/').pop();
    setActiveMenu(path || 'dashboard');
  }, [navigate, location]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
    { id: 'visitor-stats', label: 'Statistik Pengunjung', icon: TrendingUp, path: '/admin/visitor-stats' },
    { id: 'wildlife', label: 'Keanekaragaman Hayati', icon: TreePine, path: '/admin/wildlife' },
    { id: 'zones', label: 'Zona Kawasan', icon: MapPin, path: '/admin/zones' },
    { id: 'content', label: 'Konten', icon: FileText, path: '/admin/content' },
    { id: 'users', label: 'Pengguna', icon: Users, path: '/admin/users' },
    { id: 'settings', label: 'Pengaturan', icon: Settings, path: '/admin/settings' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-emerald-700">Admin Panel</h2>
          <p className="text-sm text-gray-600">TN Wasur</p>
        </div>
        
        <nav className="mt-6">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                  activeMenu === item.id
                    ? 'bg-emerald-50 text-emerald-700 border-r-2 border-emerald-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
                onClick={() => setActiveMenu(item.id)}
              >
                <IconComponent className="h-5 w-5 mr-3" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-64 p-6 border-t">
          <Button
            variant="outline"
            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <Routes>
            <Route path="dashboard" element={<DashboardOverview />} />
            <Route path="visitor-stats" element={<VisitorStatsManager />} />
            <Route path="wildlife" element={<WildlifeManagement />} />
            <Route path="zones" element={<ZoneManagement />} />
            <Route path="content" element={<ContentManagement />} />
            <Route path="users" element={<div>User Management (Coming Soon)</div>} />
            <Route path="settings" element={<div>Settings (Coming Soon)</div>} />
            <Route path="*" element={<DashboardOverview />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}