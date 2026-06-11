import React, { useState } from 'react';
import { Plus, Edit, Trash2, Eye, FileText, Calendar, User } from 'lucide-react';
import { useAdmin } from '../../contexts/AdminContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Badge } from '../../components/ui/badge';
import { toast } from 'sonner';
import { QuickArticleDemo } from './QuickArticleDemo';

export function ArticleManager() {
  const { articles, addArticle, updateArticle, deleteArticle, publishArticle } = useAdmin();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<any>(null);
  
  const [newArticle, setNewArticle] = useState({
    judul: '',
    kategori: '',
    penulis: '',
    ringkasan: '',
    konten: '',
    foto: '',
    status: 'published' as 'draft' | 'published'
  });

  const categories = [
    'Konservasi',
    'Budaya',
    'Panduan',
    'Satwa Liar',
    'Ekosistem',
    'Penelitian',
    'Ekowisata'
  ];

  const handleAddArticle = () => {
    if (!newArticle.judul || !newArticle.kategori || !newArticle.penulis || !newArticle.ringkasan || !newArticle.konten) {
      toast.error('Mohon lengkapi semua field yang wajib diisi');
      return;
    }

    addArticle(newArticle);
    setNewArticle({
      judul: '',
      kategori: '',
      penulis: '',
      ringkasan: '',
      konten: '',
      foto: '',
      status: 'published'
    });
    setIsAddDialogOpen(false);
    toast.success('Artikel berhasil ditambahkan dan langsung dipublikasi ke website!');
  };

  const handleEditArticle = () => {
    if (!editingArticle.judul || !editingArticle.kategori || !editingArticle.penulis || !editingArticle.ringkasan || !editingArticle.konten) {
      toast.error('Mohon lengkapi semua field yang wajib diisi');
      return;
    }

    updateArticle(editingArticle.id, editingArticle);
    setIsEditDialogOpen(false);
    setEditingArticle(null);
    toast.success('Artikel berhasil diperbarui!');
  };

  const handleDeleteArticle = (id: string, title: string) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus artikel "${title}"?`)) {
      deleteArticle(id);
      toast.success('Artikel berhasil dihapus!');
    }
  };

  const handlePublishArticle = (id: string, title: string) => {
    publishArticle(id);
    toast.success(`Artikel "${title}" berhasil dipublikasi!`);
  };

  const openEditDialog = (article: any) => {
    setEditingArticle({ ...article });
    setIsEditDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Manajemen Artikel</h2>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4 mr-2" />
              Tambah Artikel Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Tambah Artikel Baru</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="judul">Judul Artikel *</Label>
                <Input
                  id="judul"
                  value={newArticle.judul}
                  onChange={(e) => setNewArticle({...newArticle, judul: e.target.value})}
                  placeholder="Masukkan judul artikel"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="kategori">Kategori *</Label>
                  <Select value={newArticle.kategori} onValueChange={(value) => setNewArticle({...newArticle, kategori: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="penulis">Penulis *</Label>
                  <Input
                    id="penulis"
                    value={newArticle.penulis}
                    onChange={(e) => setNewArticle({...newArticle, penulis: e.target.value})}
                    placeholder="Nama penulis"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="ringkasan">Ringkasan *</Label>
                <Textarea
                  id="ringkasan"
                  value={newArticle.ringkasan}
                  onChange={(e) => setNewArticle({...newArticle, ringkasan: e.target.value})}
                  placeholder="Ringkasan singkat artikel"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="konten">Konten Artikel *</Label>
                <Textarea
                  id="konten"
                  value={newArticle.konten}
                  onChange={(e) => setNewArticle({...newArticle, konten: e.target.value})}
                  placeholder="Tulis konten artikel lengkap di sini..."
                  rows={8}
                />
              </div>

              <div>
                <Label htmlFor="foto">URL Foto (Opsional)</Label>
                <Input
                  id="foto"
                  value={newArticle.foto}
                  onChange={(e) => setNewArticle({...newArticle, foto: e.target.value})}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                <div className="flex items-center gap-2 text-emerald-800">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm font-medium">Artikel akan langsung dipublikasi</span>
                </div>
                <p className="text-xs text-emerald-600 mt-1">
                  Setelah disimpan, artikel akan langsung muncul di halaman blog website
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Batal
                </Button>
                <Button onClick={handleAddArticle} className="bg-emerald-600 hover:bg-emerald-700">
                  Simpan Artikel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Demo */}
      <QuickArticleDemo />

      {/* Articles List */}
      <div className="space-y-4">
        {articles.map((article) => (
          <Card key={article.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{article.judul}</h3>
                    <Badge className="bg-emerald-600">
                      Dipublikasi
                    </Badge>
                    <Badge variant="outline">{article.kategori}</Badge>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {article.tanggal}
                    </span>
                    <span className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {article.penulis}
                    </span>
                  </div>
                  
                  <p className="text-gray-700 mb-4 line-clamp-2">{article.ringkasan}</p>
                  
                  <div className="text-xs text-gray-500">
                    Konten: {article.konten.length} karakter
                  </div>
                </div>
                
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm" title="Lihat">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => openEditDialog(article)} title="Edit">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleDeleteArticle(article.id, article.judul)}
                    className="text-red-600 hover:text-red-700"
                    title="Hapus"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Artikel</DialogTitle>
          </DialogHeader>
          {editingArticle && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-judul">Judul Artikel *</Label>
                <Input
                  id="edit-judul"
                  value={editingArticle.judul}
                  onChange={(e) => setEditingArticle({...editingArticle, judul: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-kategori">Kategori *</Label>
                  <Select value={editingArticle.kategori} onValueChange={(value) => setEditingArticle({...editingArticle, kategori: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="edit-penulis">Penulis *</Label>
                  <Input
                    id="edit-penulis"
                    value={editingArticle.penulis}
                    onChange={(e) => setEditingArticle({...editingArticle, penulis: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="edit-ringkasan">Ringkasan *</Label>
                <Textarea
                  id="edit-ringkasan"
                  value={editingArticle.ringkasan}
                  onChange={(e) => setEditingArticle({...editingArticle, ringkasan: e.target.value})}
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="edit-konten">Konten Artikel *</Label>
                <Textarea
                  id="edit-konten"
                  value={editingArticle.konten}
                  onChange={(e) => setEditingArticle({...editingArticle, konten: e.target.value})}
                  rows={8}
                />
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 text-blue-800">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium">Artikel sudah dipublikasi</span>
                </div>
                <p className="text-xs text-blue-600 mt-1">
                  Perubahan akan langsung terlihat di website setelah disimpan
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                  Batal
                </Button>
                <Button onClick={handleEditArticle} className="bg-emerald-600 hover:bg-emerald-700">
                  Simpan Perubahan
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Stats */}
      <Card className="bg-emerald-50 border-emerald-200">
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-emerald-600">{articles.length}</div>
              <div className="text-sm text-emerald-700">Total Artikel</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-600">
                {articles.filter(a => a.status === 'published').length}
              </div>
              <div className="text-sm text-emerald-700">Dipublikasi</div>
            </div>
          </div>
          <div className="mt-4 p-3 bg-white/50 rounded-lg">
            <p className="text-xs text-emerald-600 text-center">
              ✨ Semua artikel yang ditambahkan langsung dipublikasi ke website
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}