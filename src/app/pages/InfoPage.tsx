import { Clock, DollarSign, Shield, Accessibility, AlertTriangle, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { visitorInfo } from '../data/mockData';

export function InfoPage() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-emerald-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {language === 'id' ? 'Informasi Pengunjung' : 'Visitor Information'}
          </h1>
          <p className="text-xl max-w-3xl">
            {language === 'id'
              ? 'Semua yang perlu Anda ketahui untuk merencanakan kunjungan ke Taman Nasional Wasur'
              : 'Everything you need to know to plan your visit to Wasur National Park'}
          </p>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Clock className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Jam Buka' : 'Opening Hours'}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span>{language === 'id' ? 'Senin - Jumat' : 'Monday - Friday'}</span>
                  <span className="font-semibold">{visitorInfo.jamOperasional.senin_jumat}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'id' ? 'Sabtu - Minggu' : 'Saturday - Sunday'}</span>
                  <span className="font-semibold">{visitorInfo.jamOperasional.sabtu_minggu}</span>
                </div>
                <div className="flex justify-between text-red-600">
                  <span>{language === 'id' ? 'Libur Nasional' : 'National Holiday'}</span>
                  <span className="font-semibold">{visitorInfo.jamOperasional.libur_nasional}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Phone className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Kontak' : 'Contact'}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-gray-400" />
                  <span>+62 971 123456</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="text-xs">info@tnwasur.go.id</span>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-4 w-4 mr-2 text-gray-400 mt-0.5" />
                  <span className="text-xs">Merauke, Papua Selatan</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <DollarSign className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Tarif Masuk' : 'Entry Fee'}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span>{language === 'id' ? 'Domestik (Dewasa)' : 'Domestic (Adult)'}</span>
                  <span className="font-semibold">Rp {visitorInfo.tarif.domestik.dewasa.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'id' ? 'Internasional (Dewasa)' : 'International (Adult)'}</span>
                  <span className="font-semibold">Rp {visitorInfo.tarif.internasional.dewasa.toLocaleString()}</span>
                </div>
                <div className="text-xs text-gray-600 mt-2">
                  *{language === 'id' ? 'Tarif khusus untuk anak-anak dan mahasiswa' : 'Special rates for children and students'}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Accessibility className="h-5 w-5 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Aksesibilitas' : 'Accessibility'}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="text-gray-600">
                  {language === 'id'
                    ? 'Fasilitas ramah disabilitas tersedia di area utama dan beberapa jalur'
                    : 'Disability-friendly facilities available in main areas and some trails'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Detailed Information */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Entry Fees */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="h-6 w-6 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Rincian Tarif' : 'Fee Details'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">{language === 'id' ? 'Pengunjung Domestik' : 'Domestic Visitors'}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>{language === 'id' ? 'Dewasa' : 'Adult'}</span>
                      <span className="font-semibold">Rp {visitorInfo.tarif.domestik.dewasa.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>{language === 'id' ? 'Anak-anak (5-12 tahun)' : 'Children (5-12 years)'}</span>
                      <span className="font-semibold">Rp {visitorInfo.tarif.domestik.anak.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>{language === 'id' ? 'Mahasiswa (dengan kartu)' : 'Student (with card)'}</span>
                      <span className="font-semibold">Rp {visitorInfo.tarif.domestik.mahasiswa.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-3">{language === 'id' ? 'Pengunjung Internasional' : 'International Visitors'}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>{language === 'id' ? 'Dewasa' : 'Adult'}</span>
                      <span className="font-semibold">Rp {visitorInfo.tarif.internasional.dewasa.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>{language === 'id' ? 'Anak-anak (5-12 tahun)' : 'Children (5-12 years)'}</span>
                      <span className="font-semibold">Rp {visitorInfo.tarif.internasional.anak.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-3">{language === 'id' ? 'Biaya Tambahan' : 'Additional Fees'}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>{language === 'id' ? 'Kamera Profesional' : 'Professional Camera'}</span>
                      <span className="font-semibold">Rp {visitorInfo.tarif.kamera.profesional.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between p-2 bg-gray-50 rounded">
                      <span>{language === 'id' ? 'Video Komersial' : 'Commercial Video'}</span>
                      <span className="font-semibold">Rp {visitorInfo.tarif.kamera.video.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Safety Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-6 w-6 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Tips Keselamatan' : 'Safety Tips'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {visitorInfo.tipsKeselamatan.map((tip, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <span className="text-emerald-600 mr-2 mt-1">✓</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Regulations and Accessibility */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Regulations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-6 w-6 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Peraturan Taman Nasional' : 'National Park Regulations'}
                </CardTitle>
                <CardDescription>
                  {language === 'id'
                    ? 'Demi kelestarian alam dan keselamatan bersama'
                    : 'For nature conservation and mutual safety'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {visitorInfo.regulasi.map((reg, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <span className="text-red-600 mr-2 mt-1">⚠</span>
                      <span>{reg}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Accessibility */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Accessibility className="h-6 w-6 mr-2 text-emerald-600" />
                  {language === 'id' ? 'Fasilitas Aksesibilitas' : 'Accessibility Facilities'}
                </CardTitle>
                <CardDescription>
                  {language === 'id'
                    ? 'Kami berkomitmen untuk aksesibilitas inklusif'
                    : 'We are committed to inclusive accessibility'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {visitorInfo.aksesibilitas.map((acc, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <span className="text-emerald-600 mr-2 mt-1">♿</span>
                      <span>{acc}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">
            {language === 'id' ? 'Pertanyaan yang Sering Diajukan' : 'Frequently Asked Questions'}
          </h2>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>
                {language === 'id'
                  ? 'Apakah perlu booking terlebih dahulu?'
                  : 'Do I need to book in advance?'}
              </AccordionTrigger>
              <AccordionContent>
                {language === 'id'
                  ? 'Booking online sangat direkomendasikan, terutama untuk kunjungan grup atau di musim liburan. Namun, kunjungan walk-in juga dimungkinkan tergantung kapasitas.'
                  : 'Online booking is highly recommended, especially for group visits or during holiday seasons. However, walk-in visits are also possible depending on capacity.'}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>
                {language === 'id'
                  ? 'Apakah wajib menggunakan pemandu?'
                  : 'Is a guide mandatory?'}
              </AccordionTrigger>
              <AccordionContent>
                {language === 'id'
                  ? 'Pemandu lokal wajib untuk trekking di hutan hujan dan beberapa area tertentu. Untuk area umum seperti visitor center dan boardwalk mangrove, pemandu bersifat opsional.'
                  : 'Local guides are mandatory for rainforest trekking and certain areas. For general areas like the visitor center and mangrove boardwalk, guides are optional.'}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>
                {language === 'id'
                  ? 'Apa waktu terbaik untuk mengamati satwa?'
                  : 'What is the best time for wildlife watching?'}
              </AccordionTrigger>
              <AccordionContent>
                {language === 'id'
                  ? 'Pagi hari (06:00-09:00) dan sore hari (16:00-18:00) adalah waktu terbaik untuk mengamati satwa. Banyak hewan aktif pada jam-jam tersebut.'
                  : 'Early morning (06:00-09:00) and late afternoon (16:00-18:00) are the best times for wildlife watching. Many animals are active during these hours.'}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>
                {language === 'id'
                  ? 'Apakah ada akomodasi di dalam taman?'
                  : 'Is there accommodation inside the park?'}
              </AccordionTrigger>
              <AccordionContent>
                {language === 'id'
                  ? 'Area camping tersedia di beberapa lokasi yang telah ditentukan. Untuk homestay dan hotel, tersedia di desa-desa sekitar dan kota Merauke.'
                  : 'Camping areas are available at designated locations. For homestays and hotels, they are available in surrounding villages and Merauke city.'}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger>
                {language === 'id'
                  ? 'Bagaimana cara ke Taman Nasional Wasur?'
                  : 'How to get to Wasur National Park?'}
              </AccordionTrigger>
              <AccordionContent>
                {language === 'id'
                  ? 'Akses utama melalui Merauke. Dari Jakarta, terbang ke Merauke (dengan transit). Dari Merauke, perjalanan darat sekitar 1-2 jam ke gerbang taman nasional. Transport dapat diatur melalui tour operator lokal.'
                  : 'Main access is through Merauke. From Jakarta, fly to Merauke (with transit). From Merauke, it\'s about 1-2 hours by road to the national park entrance. Transport can be arranged through local tour operators.'}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>


    </div>
  );
}
