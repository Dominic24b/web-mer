import React from 'react';
import { useParams, Link } from 'react-router';
import { Calendar, User, ArrowLeft, Share2, BookOpen } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAdmin } from '../contexts/AdminContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ArticleDetailPage() {
  const { id } = useParams();
  const { language } = useLanguage();
  const { articles } = useAdmin();

  // Extended articles with full content - now using dynamic articles from admin
  const extendedArticles = articles.map(article => ({
    ...article,
    konten: article.konten || `Artikel ini telah ditambahkan melalui sistem admin. 

## Konten Artikel

${article.ringkasan}

Artikel ini merupakan bagian dari upaya dokumentasi dan edukasi tentang Taman Nasional Wasur. Setiap artikel yang dipublikasikan bertujuan untuk meningkatkan pemahaman masyarakat tentang keanekaragaman hayati dan pentingnya konservasi.

## Informasi Tambahan

Untuk informasi lebih lanjut tentang topik ini, silakan hubungi tim pengelola Taman Nasional Wasur atau kunjungi pusat informasi pengunjung.

---

*Artikel ini dipublikasikan pada ${article.tanggal} oleh ${article.penulis}*`
  }));

  // Find the article by ID
  const article = extendedArticles.find(a => a.id === id);

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Artikel tidak ditemukan</h1>
          <Link to="/blog">
            <Button>Kembali ke Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  const articleImages: { [key: string]: string } = {
    'ART001': 'https://images.unsplash.com/photo-1630970460907-50c5d2a0313c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zZXJ2YXRpb24lMjBuYXR1cmUlMjBhcnRpY2xlfGVufDF8fHx8MTc3MjczNTYzOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'ART002': 'https://images.unsplash.com/photo-1759222051360-150632bb56c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpZ2Vub3VzJTIwY3VsdHVyZSUyMHBhcHVhfGVufDF8fHx8MTc3MjczNTMyOHww&ixlib=rb-4.1.0&q=80&w=1080',
    'ART003': 'https://images.unsplash.com/photo-1760612378456-0407820495d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXB1YSUyMG5hdHVyZSUyMHBob3RvZ3JhcGh5JTIwd2lsZGxpZmV8ZW58MXx8fHwxNzcyNzM1NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/blog">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Blog
            </Button>
          </Link>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
            <Badge className="bg-emerald-600">{article.kategori}</Badge>
            <span className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              {article.tanggal}
            </span>
            <span className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              {article.penulis}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {article.judul}
          </h1>
          
          <p className="text-xl text-gray-600 mb-6">
            {article.ringkasan}
          </p>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Bagikan
            </Button>
            <span className="flex items-center text-sm text-gray-500">
              <BookOpen className="h-4 w-4 mr-1" />
              {Math.ceil(article.konten.length / 1000)} menit baca
            </span>
          </div>
        </header>

        {/* Featured Image */}
        <div className="mb-8">
          <ImageWithFallback
            src={articleImages[article.id]}
            alt={article.judul}
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none">
          {article.konten.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('## ')) {
              return (
                <h2 key={index} className="text-2xl font-bold mt-8 mb-4 text-gray-900">
                  {paragraph.replace('## ', '')}
                </h2>
              );
            } else if (paragraph.startsWith('### ')) {
              return (
                <h3 key={index} className="text-xl font-semibold mt-6 mb-3 text-gray-900">
                  {paragraph.replace('### ', '')}
                </h3>
              );
            } else if (paragraph.startsWith('- ')) {
              const listItems = paragraph.split('\n').filter(item => item.startsWith('- '));
              return (
                <ul key={index} className="list-disc pl-6 mb-4 space-y-2">
                  {listItems.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-gray-700">
                      {item.replace('- ', '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}
                    </li>
                  ))}
                </ul>
              );
            } else if (paragraph.match(/^\d+\./)) {
              const listItems = paragraph.split('\n').filter(item => item.match(/^\d+\./));
              return (
                <ol key={index} className="list-decimal pl-6 mb-4 space-y-2">
                  {listItems.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-gray-700">
                      {item.replace(/^\d+\.\s/, '')}
                    </li>
                  ))}
                </ol>
              );
            } else {
              return (
                <p key={index} className="text-gray-700 mb-4 leading-relaxed">
                  {paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}
                </p>
              );
            }
          })}
        </div>

        {/* Article Footer */}
        <footer className="mt-12 pt-8 border-t">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Tentang Penulis</h4>
              <p className="text-gray-600">{article.penulis}</p>
            </div>
            <Button variant="outline">
              <Share2 className="h-4 w-4 mr-2" />
              Bagikan Artikel
            </Button>
          </div>
        </footer>
      </article>

      {/* Related Articles */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Artikel Terkait</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {extendedArticles
              .filter(a => a.id !== article.id)
              .slice(0, 3)
              .map((relatedArticle) => (
                <Card key={relatedArticle.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <ImageWithFallback
                      src={articleImages[relatedArticle.id]}
                      alt={relatedArticle.judul}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <Badge className="mb-2 bg-emerald-600">{relatedArticle.kategori}</Badge>
                    <h3 className="font-semibold mb-2 line-clamp-2">{relatedArticle.judul}</h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{relatedArticle.ringkasan}</p>
                    <Link to={`/blog/${relatedArticle.id}`}>
                      <Button variant="outline" size="sm" className="w-full">
                        Baca Artikel
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}