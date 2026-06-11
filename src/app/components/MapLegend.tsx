import { useLanguage } from '../contexts/LanguageContext';

const legendItems = [
  { type: 'Urban Area', color: '#dc2626', icon: '🏙️' },
  { type: 'Coastal Area', color: '#0ea5e9', icon: '🏖️' },
  { type: 'National Park', color: '#16a34a', icon: '🌳' },
  { type: 'Border Area', color: '#8b5cf6', icon: '🚩' },
  { type: 'Natural Wonder', color: '#eab308', icon: '🏞️' },
];

export function MapLegend() {
  const { language } = useLanguage();

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border">
      <h3 className="font-semibold mb-3 text-sm">
        {language === 'id' ? 'Legenda Peta' : 'Map Legend'}
      </h3>
      <div className="space-y-2">
        {legendItems.map((item) => (
          <div key={item.type} className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-lg">{item.icon}</span>
            </div>
            <span className="text-gray-700">{item.type}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t text-xs text-gray-500">
        {language === 'id' 
          ? 'Klik marker untuk detail lokasi' 
          : 'Click markers for location details'}
      </div>
    </div>
  );
}