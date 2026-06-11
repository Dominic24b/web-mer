import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { Calendar as CalendarIcon, Users, CreditCard, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { Checkbox } from '../components/ui/checkbox';
import { destinasis, aktivitass, destinasiAktivitass } from '../data/mockData';
import { format } from 'date-fns';

export function BookingPage() {
  const { language } = useLanguage();
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [date, setDate] = useState<Date>();
  const [selectedDestination, setSelectedDestination] = useState(searchParams.get('destination') || '');
  const [selectedActivities, setSelectedActivities] = useState<string[]>(
    searchParams.get('activity') ? [searchParams.get('activity')!] : []
  );
  const [participants, setParticipants] = useState('1');
  const [needGuide, setNeedGuide] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    nationality: 'Indonesia',
    idNumber: '',
  });

  const availableActivities = selectedDestination
    ? destinasiAktivitass
        .filter(da => da.id_destinasi === selectedDestination)
        .map(da => aktivitass.find(a => a.id_aktivitas === da.id_aktivitas))
        .filter(Boolean)
    : aktivitass;

  const calculateTotal = () => {
    const basePrice = language === 'id' ? 25000 : 150000;
    const participantsCount = parseInt(participants) || 1;
    const activityPrice = selectedActivities.length * 50000;
    const guidePrice = needGuide ? 200000 : 0;
    return (basePrice * participantsCount) + activityPrice + guidePrice;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingComplete(true);
  };

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <Card className="max-w-2xl w-full mx-4">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="h-20 w-20 text-emerald-600" />
            </div>
            <CardTitle className="text-3xl">
              {language === 'id' ? 'Booking Berhasil!' : 'Booking Successful!'}
            </CardTitle>
            <CardDescription className="text-lg">
              {language === 'id'
                ? 'Terima kasih telah memesan kunjungan ke Taman Nasional Wasur'
                : 'Thank you for booking your visit to Wasur National Park'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-emerald-50 p-6 rounded-lg space-y-3">
              <h3 className="font-semibold text-lg">
                {language === 'id' ? 'Detail Booking:' : 'Booking Details:'}
              </h3>
              <div className="text-sm space-y-2">
                <p><strong>{language === 'id' ? 'Nama:' : 'Name:'}</strong> {formData.name}</p>
                <p><strong>{language === 'id' ? 'Email:' : 'Email:'}</strong> {formData.email}</p>
                <p><strong>{language === 'id' ? 'Tanggal:' : 'Date:'}</strong> {date ? format(date, 'PPP') : '-'}</p>
                <p><strong>{language === 'id' ? 'Peserta:' : 'Participants:'}</strong> {participants} {language === 'id' ? 'orang' : 'people'}</p>
                <p><strong>{language === 'id' ? 'Total Biaya:' : 'Total Cost:'}</strong> Rp {calculateTotal().toLocaleString()}</p>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg text-sm">
              <p className="font-semibold mb-2">
                {language === 'id' ? '📧 Email Konfirmasi' : '📧 Confirmation Email'}
              </p>
              <p className="text-gray-600">
                {language === 'id'
                  ? 'E-ticket dan instruksi lebih lanjut telah dikirim ke email Anda. Silakan periksa inbox atau folder spam.'
                  : 'E-ticket and further instructions have been sent to your email. Please check your inbox or spam folder.'}
              </p>
            </div>
            <Button
              className="w-full bg-emerald-600 hover:bg-emerald-700"
              onClick={() => window.location.href = '/'}
            >
              {language === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            {language === 'id' ? 'Booking Kunjungan' : 'Book Your Visit'}
          </h1>
          <p className="text-gray-600">
            {language === 'id'
              ? 'Rencanakan kunjungan Anda ke Taman Nasional Wasur'
              : 'Plan your visit to Wasur National Park'}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= s ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div className={`flex-1 h-1 mx-2 ${step > s ? 'bg-emerald-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between max-w-3xl mx-auto mt-2 text-sm">
            <span>{language === 'id' ? 'Pilih Aktivitas' : 'Select Activities'}</span>
            <span className="text-center">{language === 'id' ? 'Data Pengunjung' : 'Visitor Data'}</span>
            <span className="text-right">{language === 'id' ? 'Pembayaran' : 'Payment'}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Step 1: Select Activities */}
              {step === 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle>{language === 'id' ? 'Pilih Destinasi & Aktivitas' : 'Select Destination & Activities'}</CardTitle>
                    <CardDescription>
                      {language === 'id'
                        ? 'Pilih destinasi yang ingin dikunjungi dan aktivitas yang ingin dilakukan'
                        : 'Choose the destination you want to visit and activities you want to do'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>{language === 'id' ? 'Destinasi' : 'Destination'}</Label>
                      <Select value={selectedDestination} onValueChange={setSelectedDestination}>
                        <SelectTrigger>
                          <SelectValue placeholder={language === 'id' ? 'Pilih destinasi' : 'Select destination'} />
                        </SelectTrigger>
                        <SelectContent>
                          {destinasis.map((dest) => (
                            <SelectItem key={dest.id_destinasi} value={dest.id_destinasi}>
                              {dest.nama_destinasi}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>{language === 'id' ? 'Tanggal Kunjungan' : 'Visit Date'}</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, 'PPP') : language === 'id' ? 'Pilih tanggal' : 'Pick a date'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={date} onSelect={setDate} disabled={(date) => date < new Date()} />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label>{language === 'id' ? 'Jumlah Peserta' : 'Number of Participants'}</Label>
                      <Input
                        type="number"
                        min="1"
                        max="50"
                        value={participants}
                        onChange={(e) => setParticipants(e.target.value)}
                      />
                    </div>

                    <div className="space-y-3">
                      <Label>{language === 'id' ? 'Aktivitas' : 'Activities'} ({language === 'id' ? 'opsional' : 'optional'})</Label>
                      {availableActivities.map((activity: any) => (
                        <div key={activity.id_aktivitas} className="flex items-start space-x-3 p-3 border rounded-lg">
                          <Checkbox
                            id={activity.id_aktivitas}
                            checked={selectedActivities.includes(activity.id_aktivitas)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedActivities([...selectedActivities, activity.id_aktivitas]);
                              } else {
                                setSelectedActivities(selectedActivities.filter(id => id !== activity.id_aktivitas));
                              }
                            }}
                          />
                          <div className="flex-1">
                            <label htmlFor={activity.id_aktivitas} className="font-semibold cursor-pointer">
                              {activity.nama_aktivitas}
                            </label>
                            <p className="text-sm text-gray-600">{activity.deskripsi}</p>
                            <p className="text-sm text-emerald-600 mt-1">+Rp 50,000</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-start space-x-3 p-4 border rounded-lg bg-gray-50">
                      <Checkbox id="guide" checked={needGuide} onCheckedChange={(checked) => setNeedGuide(!!checked)} />
                      <div className="flex-1">
                        <label htmlFor="guide" className="font-semibold cursor-pointer">
                          {language === 'id' ? 'Pemandu Lokal' : 'Local Guide'}
                        </label>
                        <p className="text-sm text-gray-600">
                          {language === 'id'
                            ? 'Pemandu berpengalaman yang mengenal area dengan baik'
                            : 'Experienced guide who knows the area well'}
                        </p>
                        <p className="text-sm text-emerald-600 mt-1">+Rp 200,000</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 2: Visitor Data */}
              {step === 2 && (
                <Card>
                  <CardHeader>
                    <CardTitle>{language === 'id' ? 'Data Pengunjung' : 'Visitor Information'}</CardTitle>
                    <CardDescription>
                      {language === 'id'
                        ? 'Lengkapi data diri Anda untuk pembuatan e-ticket'
                        : 'Complete your information for e-ticket generation'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">{language === 'id' ? 'Nama Lengkap' : 'Full Name'} *</Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">{language === 'id' ? 'Nomor Telepon' : 'Phone Number'} *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nationality">{language === 'id' ? 'Kewarganegaraan' : 'Nationality'} *</Label>
                      <Select
                        value={formData.nationality}
                        onValueChange={(value) => setFormData({ ...formData, nationality: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Indonesia">Indonesia</SelectItem>
                          <SelectItem value="Malaysia">Malaysia</SelectItem>
                          <SelectItem value="Australia">Australia</SelectItem>
                          <SelectItem value="Other">{language === 'id' ? 'Lainnya' : 'Other'}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="idNumber">{language === 'id' ? 'Nomor Identitas (KTP/Paspor)' : 'ID Number (KTP/Passport)'} *</Label>
                      <Input
                        id="idNumber"
                        required
                        value={formData.idNumber}
                        onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <Card>
                  <CardHeader>
                    <CardTitle>{language === 'id' ? 'Pembayaran' : 'Payment'}</CardTitle>
                    <CardDescription>
                      {language === 'id'
                        ? 'Pilih metode pembayaran dan selesaikan transaksi'
                        : 'Choose payment method and complete transaction'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-4">
                        {language === 'id'
                          ? 'Metode pembayaran tersedia:'
                          : 'Available payment methods:'}
                      </p>
                      <div className="space-y-2">
                        <div className="p-3 border rounded cursor-pointer hover:bg-white">
                          <div className="flex items-center">
                            <CreditCard className="h-5 w-5 mr-3 text-emerald-600" />
                            <div>
                              <p className="font-semibold">Virtual Account</p>
                              <p className="text-sm text-gray-600">BCA, BNI, Mandiri, BRI</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 border rounded cursor-pointer hover:bg-white">
                          <div className="flex items-center">
                            <CreditCard className="h-5 w-5 mr-3 text-emerald-600" />
                            <div>
                              <p className="font-semibold">QRIS</p>
                              <p className="text-sm text-gray-600">{language === 'id' ? 'Scan untuk bayar' : 'Scan to pay'}</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 border rounded cursor-pointer hover:bg-white">
                          <div className="flex items-center">
                            <CreditCard className="h-5 w-5 mr-3 text-emerald-600" />
                            <div>
                              <p className="font-semibold">Kartu Kredit/Debit</p>
                              <p className="text-sm text-gray-600">Visa, Mastercard, JCB</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>{language === 'id' ? 'Ringkasan' : 'Summary'}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedDestination && (
                    <div>
                      <p className="text-sm text-gray-600">{language === 'id' ? 'Destinasi' : 'Destination'}</p>
                      <p className="font-semibold">
                        {destinasis.find(d => d.id_destinasi === selectedDestination)?.nama_destinasi}
                      </p>
                    </div>
                  )}

                  {date && (
                    <div>
                      <p className="text-sm text-gray-600">{language === 'id' ? 'Tanggal' : 'Date'}</p>
                      <p className="font-semibold">{format(date, 'PPP')}</p>
                    </div>
                  )}

                  <div>
                    <p className="text-sm text-gray-600">{language === 'id' ? 'Peserta' : 'Participants'}</p>
                    <p className="font-semibold">{participants} {language === 'id' ? 'orang' : 'people'}</p>
                  </div>

                  <div className="border-t pt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>{language === 'id' ? 'Tiket Masuk' : 'Entry Ticket'}</span>
                      <span>Rp {((language === 'id' ? 25000 : 150000) * parseInt(participants || '1')).toLocaleString()}</span>
                    </div>
                    {selectedActivities.length > 0 && (
                      <div className="flex justify-between">
                        <span>{language === 'id' ? 'Aktivitas' : 'Activities'} ({selectedActivities.length})</span>
                        <span>Rp {(selectedActivities.length * 50000).toLocaleString()}</span>
                      </div>
                    )}
                    {needGuide && (
                      <div className="flex justify-between">
                        <span>{language === 'id' ? 'Pemandu' : 'Guide'}</span>
                        <span>Rp 200,000</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-emerald-600">Rp {calculateTotal().toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {step > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full"
                        onClick={() => setStep(step - 1)}
                      >
                        {language === 'id' ? 'Kembali' : 'Back'}
                      </Button>
                    )}
                    {step < 3 && (
                      <Button
                        type="button"
                        className="w-full bg-emerald-600 hover:bg-emerald-700"
                        onClick={() => setStep(step + 1)}
                        disabled={!selectedDestination || !date}
                      >
                        {language === 'id' ? 'Lanjutkan' : 'Continue'}
                      </Button>
                    )}
                    {step === 3 && (
                      <Button
                        type="submit"
                        className="w-full bg-emerald-600 hover:bg-emerald-700"
                      >
                        {language === 'id' ? 'Bayar Sekarang' : 'Pay Now'}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
