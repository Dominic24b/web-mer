import { Link } from 'react-router';
import { Calendar, User, ArrowRight, Tag, Plus } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAdmin } from '../contexts/AdminContext';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';

export function BlogPage() {
  const { language } = useLanguage();
  const { articles, addArticle } = useAdmin();

  // Debug logging
  console.log('🔍 BlogPage Debug:');
  console.log('Total articles from context:', articles.length);
  console.log('Articles data:', articles);

  // Filter hanya artikel yang published dan urutkan berdasarkan tanggal terbaru
  const publishedArticles = articles
    .filter(article => article.status === 'published')
    .sort((a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime());

  console.log('Published articles:', publishedArticles.length);
  console.log('Published articles data:', publishedArticles);

  // Test function untuk menambah artikel
  const handleTestAddArticle = () => {
    const testArticle = {
      judul: `Test Artikel ${Date.now()}`,
      kategori: 'Konservasi',
      penulis: 'Test Admin',
      ringkasan: 'Ini adalah artikel test untuk memastikan sistem berfungsi dengan baik.',
      konten: 'Konten lengkap artikel test ini menjelaskan bahwa sistem penambahan artikel sudah berfungsi dengan baik dan artikel baru langsung muncul di halaman blog.',
      foto: '/images/blog-test-article.jpg',
      status: 'published' as const
    };
    
    addArticle(testArticle);
    toast.success('Test artikel berhasil ditambahkan dan langsung muncul di blog!');
  };

  // Fungsi untuk mendapatkan gambar artikel
  const getArticleImage = (article: any) => {
    // Jika artikel memiliki foto URL, gunakan itu
    if (article.foto && article.foto.startsWith('http')) {
      return article.foto;
    }
    
    // Jika tidak, gunakan gambar default berdasarkan kategori
    const categoryImages: { [key: string]: string } = {
      'Konservasi': '/images/blog-conservation.jpg',
      'Budaya': '/images/blog-culture.jpg',
      'Panduan': '/images/blog-guide.jpg',
      'Satwa Liar': '/images/blog-wildlife.jpg',
      'Ekosistem': '/images/blog-ecosystem.jpg',
      'Ekowisata': '/images/blog-ecotourism.jpg',
      'Penelitian': '/images/blog-research.jpg'
    };
    
    return categoryImages[article.kategori] || categoryImages['Konservasi'];
  };

  const articleImages: { [key: string]: string } = {
    'ART001': '/images/blog-biodiversity.jpg',
    'ART002': '/images/blog-marind-culture.jpg',
    'ART003': '/images/blog-ecotourism-guide.jpg',
  };

  const additionalArticles = [
    {
      id: 'ART004',
      judul: language === 'id' ? 'Cenderawasih: Burung Surga dari Papua' : 'Bird of Paradise: Heaven\'s Bird from Papua',
      kategori: language === 'id' ? 'Satwa Liar' : 'Wildlife',
      tanggal: '2026-03-01',
      penulis: 'Dr. Ornithologist',
      ringkasan: language === 'id' 
        ? 'Mengenal lebih dekat kehidupan dan perilaku unik burung cenderawasih di habitat alaminya'
        : 'Getting to know the life and unique behavior of birds of paradise in their natural habitat',
      konten: '',
      foto: 'wildlife-article',
      image: '/images/blog-wildlife-featured.jpg'
    },
    {
      id: 'ART005',
      judul: language === 'id' ? 'Savana Wasur: Padang Rumput Terluas di Papua' : 'Wasur Savanna: Papua\'s Largest Grassland',
      kategori: language === 'id' ? 'Ekosistem' : 'Ecosystem',
      tanggal: '2026-02-28',
      penulis: 'Tim Ekologi',
      ringkasan: language === 'id'
        ? 'Keunikan ekosistem savana tropis di Papua dan pentingnya bagi keanekaragaman hayati'
        : 'The uniqueness of tropical savanna ecosystem in Papua and its importance for biodiversity',
      konten: '',
      foto: 'savanna-article',
      image: '/images/blog-savanna-featured.jpg'
    },
    {
      id: 'ART006',
      judul: language === 'id' ? 'Kanguru Pohon: Marsupial Langka Papua' : 'Tree Kangaroo: Papua\'s Rare Marsupial',
      kategori: language === 'id' ? 'Satwa Liar' : 'Wildlife',
      tanggal: '2026-02-22',
      penulis: 'Wildlife Biologist',
      ringkasan: language === 'id'
        ? 'Upaya konservasi kanguru pohon dan tantangan yang dihadapi di habitat alaminya'
        : 'Tree kangaroo conservation efforts and challenges faced in their natural habitat',
      konten: '',
      foto: 'kangaroo-article',
      image: '/images/blog-kangaroo-featured.jpg'
    }
  ];

  // Jika tidak ada artikel published, tampilkan pesan
  if (publishedArticles.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <section className="bg-emerald-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {language === 'id' ? 'Blog & Artikel' : 'Blog & Articles'}
            </h1>
            <p className="text-xl max-w-3xl">
              {language === 'id'
                ? 'Baca artikel tentang keanekaragaman hayati, konservasi, dan budaya di Taman Nasional Wasur'
                : 'Read articles about biodiversity, conservation, and culture at Wasur National Park'}
            </p>
          </div>
        </section>
        
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'id' ? 'Debug Info' : 'Debug Info'}
            </h2>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <p className="text-sm">Total articles from context: {articles.length}</p>
              <p className="text-sm">Published articles: {publishedArticles.length}</p>
              <Button onClick={handleTestAddArticle} className="mt-4">
                Test Tambah Artikel
              </Button>
            </div>
            <p className="text-gray-600">
              {language === 'id' 
                ? 'Tidak ada artikel published yang ditemukan. Cek console untuk debug info.'
                : 'No published articles found. Check console for debug info.'}
            </p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-emerald-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {language === 'id' ? 'Blog & Artikel' : 'Blog & Articles'}
              </h1>
              <p className="text-xl max-w-3xl">
                {language === 'id'
                  ? 'Baca artikel tentang keanekaragaman hayati, konservasi, dan budaya di Taman Nasional Wasur'
                  : 'Read articles about biodiversity, conservation, and culture at Wasur National Park'}
              </p>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>{publishedArticles.length} artikel tersedia</span>
                </div>
                <div className="text-xs mt-1 opacity-80">
                  Diperbarui secara real-time
                </div>
                <div className="text-xs mt-1 opacity-60">
                  Debug: Total {articles.length} | Published {publishedArticles.length}
                </div>
                <Button 
                  size="sm" 
                  onClick={handleTestAddArticle}
                  className="mt-2 bg-white/20 hover:bg-white/30 text-white border-white/30"
                >
                  <Plus className="h-3 w-3 mr-1" />
                  Test Tambah Artikel
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4 bg-emerald-600">{language === 'id' ? 'Artikel Terbaru' : 'Latest Article'}</Badge>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative h-96 lg:h-auto rounded-lg overflow-hidden">
              <ImageWithFallback
                src={getArticleImage(publishedArticles[0])}
                alt={publishedArticles[0].judul}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <span className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {publishedArticles[0].tanggal}
                </span>
                <span className="flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  {publishedArticles[0].penulis}
                </span>
                <Badge variant="outline">{publishedArticles[0].kategori}</Badge>
              </div>
              <h2 className="text-3xl font-bold mb-4">{publishedArticles[0].judul}</h2>
              <p className="text-gray-600 text-lg mb-6">{publishedArticles[0].ringkasan}</p>
              {publishedArticles[0].konten && (
                <p className="text-gray-700 mb-6 line-clamp-3">{publishedArticles[0].konten}</p>
              )}
              <Link to={`/blog/${publishedArticles[0].id}`}>
                <Button className="bg-emerald-600 hover:bg-emerald-700 w-fit">
                  {language === 'id' ? 'Baca Selengkapnya' : 'Read More'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* All Articles */}
      {publishedArticles.length > 1 && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">
                {language === 'id' ? 'Artikel Lainnya' : 'Other Articles'}
              </h2>
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700">
                {publishedArticles.length} artikel tersedia
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {publishedArticles.slice(1).map((article) => (
                <Card key={article.id} className="overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
                  <div className="relative h-48">
                    <ImageWithFallback
                      src={getArticleImage(article)}
                      alt={article.judul}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-emerald-600">
                      {article.kategori}
                    </Badge>
                    {/* Badge untuk artikel baru (dalam 7 hari terakhir) */}
                    {new Date().getTime() - new Date(article.tanggal).getTime() < 7 * 24 * 60 * 60 * 1000 && (
                      <Badge className="absolute top-4 right-4 bg-red-500">
                        {language === 'id' ? 'BARU' : 'NEW'}
                      </Badge>
                    )}
                  </div>

                  <CardHeader className="flex-1">
                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                      <span className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {article.tanggal}
                      </span>
                      <span className="flex items-center">
                        <User className="h-3 w-3 mr-1" />
                        {article.penulis}
                      </span>
                    </div>
                    <CardTitle className="line-clamp-2">{article.judul}</CardTitle>
                    <CardDescription className="line-clamp-3">{article.ringkasan}</CardDescription>
                  </CardHeader>

                  <CardFooter>
                    <Link to={`/blog/${article.id}`} className="w-full">
                      <Button variant="outline" className="w-full">
                        {language === 'id' ? 'Baca Artikel' : 'Read Article'}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <Tag className="h-6 w-6 mr-2 text-emerald-600" />
            {language === 'id' ? 'Kategori Artikel' : 'Article Categories'}
          </h2>
          <div className="flex flex-wrap gap-3">
            {/* Tampilkan kategori yang ada dari artikel published */}
            {Array.from(new Set(publishedArticles.map(article => article.kategori))).map((category) => (
              <Button key={category} variant="outline" className="hover:bg-emerald-50">
                {category}
                <Badge variant="secondary" className="ml-2">
                  {publishedArticles.filter(article => article.kategori === category).length}
                </Badge>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-12 bg-emerald-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            {language === 'id' ? 'Berlangganan Newsletter' : 'Subscribe to Newsletter'}
          </h2>
          <p className="text-gray-600 mb-8">
            {language === 'id'
              ? 'Dapatkan update artikel terbaru tentang Taman Nasional Wasur langsung ke email Anda'
              : 'Get the latest articles about Wasur National Park directly to your email'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder={language === 'id' ? 'Alamat email Anda' : 'Your email address'}
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              {language === 'id' ? 'Berlangganan' : 'Subscribe'}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
