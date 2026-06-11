import React, { createContext, useContext, useState, useEffect } from 'react';

interface VisitorStats {
  today: number;
  thisWeek: number;
  thisMonth: number;
  thisYear: number;
  totalAllTime: number;
  lastResetDate: string;
  isOpen: boolean;
  openingTime: string;
  closingTime: string;
}

interface ActivityLog {
  id: string;
  action: string;
  timestamp: string;
  user: string;
}

interface Article {
  id: string;
  judul: string;
  kategori: string;
  tanggal: string;
  penulis: string;
  ringkasan: string;
  konten: string;
  foto: string;
  status: 'draft' | 'published';
}

interface AdminContextType {
  visitorStats: VisitorStats;
  activityLogs: ActivityLog[];
  articles: Article[];
  updateVisitorStats: (stats: Partial<VisitorStats>) => void;
  addActivityLog: (action: string, user: string) => void;
  refreshStats: () => void;
  addArticle: (article: Omit<Article, 'id' | 'tanggal'>) => void;
  updateArticle: (id: string, article: Partial<Article>) => void;
  deleteArticle: (id: string) => void;
  publishArticle: (id: string) => void;
  addVisitor: () => void;
  resetDailyStats: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [visitorStats, setVisitorStats] = useState<VisitorStats>(() => {
    const today = new Date().toISOString().split('T')[0];
    const currentHour = new Date().getHours();
    const isOpen = currentHour >= 8 && currentHour < 17; // Buka 08:00-17:00
    
    return {
      today: 0,
      thisWeek: 0,
      thisMonth: 0,
      thisYear: 0,
      totalAllTime: 156789, // Base number dari sejarah
      lastResetDate: today,
      isOpen: isOpen,
      openingTime: '08:00',
      closingTime: '17:00'
    };
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([
    {
      id: '1',
      action: 'Sistem statistik pengunjung direset untuk hari baru',
      timestamp: new Date().toISOString(),
      user: 'System'
    }
  ]);

  const [articles, setArticles] = useState<Article[]>([
    {
      id: "ART001",
      judul: "Keanekaragaman Hayati Taman Nasional Wasur",
      kategori: "Konservasi",
      tanggal: "2026-02-15",
      penulis: "Tim Konservasi Wasur",
      ringkasan: "Eksplorasi keanekaragaman hayati unik di Wasur, dari savana hingga hutan mangrove",
      konten: "Taman Nasional Wasur merupakan salah satu kawasan konservasi terpenting di Papua...",
      foto: "conservation-1",
      status: "published"
    },
    {
      id: "ART002",
      judul: "Budaya Suku Marind: Harmoni dengan Alam",
      kategori: "Budaya",
      tanggal: "2026-02-20",
      penulis: "Antropolog Budaya Papua",
      ringkasan: "Mengenal lebih dekat kehidupan dan kearifan lokal suku Marind",
      konten: "Suku Marind telah hidup harmonis dengan alam Wasur selama berabad-abad...",
      foto: "marind-culture",
      status: "published"
    },
    {
      id: "ART003",
      judul: "Panduan Ekowisata Bertanggung Jawab",
      kategori: "Panduan",
      tanggal: "2026-02-25",
      penulis: "Ranger Taman Nasional",
      ringkasan: "Tips dan etika untuk wisata yang ramah lingkungan di Wasur",
      konten: "Sebagai pengunjung, kita memiliki tanggung jawab untuk menjaga kelestarian...",
      foto: "ecotourism-guide",
      status: "published"
    }
  ]);

  // Debug logging
  console.log('🔧 AdminContext - Initial articles:', articles.length);

  // Check dan reset statistik setiap menit
  useEffect(() => {
    const checkAndReset = () => {
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      
      // Cek apakah taman buka (08:00-17:00)
      const isCurrentlyOpen = currentHour >= 8 && currentHour < 17;
      
      setVisitorStats(prev => {
        const newStats = { ...prev, isOpen: isCurrentlyOpen };
        
        // Reset harian pada jam 00:00
        if (prev.lastResetDate !== today) {
          addActivityLog(`Statistik harian direset - Hari baru: ${today}`, 'System');
          return {
            ...newStats,
            today: 0,
            lastResetDate: today
          };
        }
        
        // Reset mingguan (setiap Senin jam 00:00)
        if (now.getDay() === 1 && currentHour === 0 && currentMinute === 0) {
          addActivityLog('Statistik mingguan direset', 'System');
          return {
            ...newStats,
            thisWeek: 0
          };
        }
        
        // Reset bulanan (tanggal 1 jam 00:00)
        if (now.getDate() === 1 && currentHour === 0 && currentMinute === 0) {
          addActivityLog('Statistik bulanan direset', 'System');
          return {
            ...newStats,
            thisMonth: 0
          };
        }
        
        // Reset tahunan (1 Januari jam 00:00)
        if (now.getMonth() === 0 && now.getDate() === 1 && currentHour === 0 && currentMinute === 0) {
          addActivityLog('Statistik tahunan direset', 'System');
          return {
            ...newStats,
            thisYear: 0
          };
        }
        
        return newStats;
      });
    };

    // Jalankan pengecekan setiap menit
    const interval = setInterval(checkAndReset, 60000);
    
    // Jalankan sekali saat komponen mount
    checkAndReset();
    
    return () => clearInterval(interval);
  }, []);

  // Simulasi pengunjung masuk secara random saat taman buka
  useEffect(() => {
    const simulateVisitors = () => {
      if (visitorStats.isOpen) {
        // Random chance pengunjung masuk (20% setiap 10 detik)
        if (Math.random() < 0.2) {
          const visitorsCount = Math.floor(Math.random() * 3) + 1; // 1-3 pengunjung
          addVisitor(visitorsCount);
        }
      }
    };

    const interval = setInterval(simulateVisitors, 10000); // Cek setiap 10 detik
    return () => clearInterval(interval);
  }, [visitorStats.isOpen]);

  const updateVisitorStats = (newStats: Partial<VisitorStats>) => {
    setVisitorStats(prev => ({ ...prev, ...newStats }));
    addActivityLog('Statistik pengunjung diperbarui manual', 'Admin');
  };

  const addActivityLog = (action: string, user: string) => {
    const newLog: ActivityLog = {
      id: Date.now().toString(),
      action,
      timestamp: new Date().toISOString(),
      user
    };
    setActivityLogs(prev => [newLog, ...prev.slice(0, 19)]); // Keep only last 20 logs
  };

  const refreshStats = () => {
    addActivityLog('Data statistik di-refresh', 'Admin');
  };

  const addVisitor = (count: number = 1) => {
    if (!visitorStats.isOpen) {
      addActivityLog('Pengunjung mencoba masuk saat taman tutup', 'System');
      return;
    }

    setVisitorStats(prev => ({
      ...prev,
      today: prev.today + count,
      thisWeek: prev.thisWeek + count,
      thisMonth: prev.thisMonth + count,
      thisYear: prev.thisYear + count,
      totalAllTime: prev.totalAllTime + count
    }));

    if (count === 1) {
      addActivityLog(`${count} pengunjung baru masuk`, 'System');
    } else {
      addActivityLog(`${count} pengunjung baru masuk`, 'System');
    }
  };

  const resetDailyStats = () => {
    const today = new Date().toISOString().split('T')[0];
    setVisitorStats(prev => ({
      ...prev,
      today: 0,
      lastResetDate: today
    }));
    addActivityLog('Statistik harian direset manual', 'Admin');
  };

  const addArticle = (articleData: Omit<Article, 'id' | 'tanggal'>) => {
    const newArticle: Article = {
      ...articleData,
      id: `ART${Date.now()}`,
      tanggal: new Date().toISOString().split('T')[0],
    };
    console.log('🔧 AdminContext - Adding article:', newArticle);
    setArticles(prev => {
      const updated = [newArticle, ...prev];
      console.log('🔧 AdminContext - Updated articles:', updated.length, updated);
      return updated;
    });
    addActivityLog(`Artikel "${newArticle.judul}" ditambahkan dan dipublikasi`, 'Admin');
  };

  const updateArticle = (id: string, articleData: Partial<Article>) => {
    setArticles(prev => prev.map(article => 
      article.id === id ? { ...article, ...articleData } : article
    ));
    addActivityLog(`Artikel diperbarui`, 'Admin');
  };

  const deleteArticle = (id: string) => {
    const article = articles.find(a => a.id === id);
    setArticles(prev => prev.filter(article => article.id !== id));
    addActivityLog(`Artikel "${article?.judul}" dihapus`, 'Admin');
  };

  const publishArticle = (id: string) => {
    const article = articles.find(a => a.id === id);
    setArticles(prev => prev.map(article => 
      article.id === id ? { ...article, status: 'published' } : article
    ));
    addActivityLog(`Artikel "${article?.judul}" dipublikasi`, 'Admin');
  };

  return (
    <AdminContext.Provider value={{
      visitorStats,
      activityLogs,
      articles,
      updateVisitorStats,
      addActivityLog,
      refreshStats,
      addArticle,
      updateArticle,
      deleteArticle,
      publishArticle,
      addVisitor,
      resetDailyStats
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
}