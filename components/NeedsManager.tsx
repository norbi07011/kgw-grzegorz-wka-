import React, { useState } from 'react';
import { CharityRecipient, DonationCategory } from '../types';

interface NeedsManagerProps {
  recipients: CharityRecipient[];
  categoryIcons: Record<DonationCategory, string>;
}

const NeedsManager: React.FC<NeedsManagerProps> = ({ recipients, categoryIcons }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'urgent' | 'current'>('all');
  const [selectedCategory, setSelectedCategory] = useState<DonationCategory | 'all'>('all');

  // Agregacja wszystkich potrzeb
  const getAllNeeds = () => {
    const allNeeds: Array<{
      recipientId: string;
      recipientName: string;
      recipientType: string;
      need: string;
      isUrgent: boolean;
      categories: DonationCategory[];
    }> = [];

    recipients.forEach(recipient => {
      recipient.currentNeeds.forEach(need => {
        allNeeds.push({
          recipientId: recipient.id,
          recipientName: recipient.name,
          recipientType: recipient.type,
          need,
          isUrgent: false,
          categories: recipient.acceptedCategories
        });
      });

      recipient.urgentNeeds.forEach(need => {
        allNeeds.push({
          recipientId: recipient.id,
          recipientName: recipient.name,
          recipientType: recipient.type,
          need,
          isUrgent: true,
          categories: recipient.acceptedCategories
        });
      });
    });

    return allNeeds;
  };

  const filteredNeeds = getAllNeeds().filter(need => {
    if (activeFilter === 'urgent' && !need.isUrgent) return false;
    if (activeFilter === 'current' && need.isUrgent) return false;
    
    if (selectedCategory !== 'all') {
      return need.categories.includes(selectedCategory);
    }
    
    return true;
  });

  const getRecipientTypeIcon = (type: string) => {
    switch (type) {
      case 'dom-dziecka': return '🏠';
      case 'schronisko-zwierząt': return '🐕';
      case 'dom-seniora': return '👵';
      case 'rodziny-potrzebujące': return '👨‍👩‍👧‍👦';
      default: return '🤝';
    }
  };

  const getRecipientTypeLabel = (type: string) => {
    switch (type) {
      case 'dom-dziecka': return 'Dom Dziecka';
      case 'schronisko-zwierząt': return 'Schronisko';
      case 'dom-seniora': return 'Dom Seniora';
      case 'rodziny-potrzebujące': return 'Rodziny';
      default: return 'Inne';
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold gradient-text mb-4">Aktualne Potrzeby</h2>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
          Zobacz czego najbardziej potrzebują nasze podopieczne organizacje
        </p>
      </div>

      {/* Filtry */}
      <div className="bg-white rounded-2xl shadow-xl border-4 border-purple-100 p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Filtr pilności */}
          <div>
            <h4 className="font-bold text-slate-800 mb-4">🚨 Filtruj według pilności:</h4>
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'all', label: '📋 Wszystkie', color: 'bg-slate-100 text-slate-700' },
                { value: 'urgent', label: '🔥 Pilne', color: 'bg-red-100 text-red-700' },
                { value: 'current', label: '📝 Standardowe', color: 'bg-blue-100 text-blue-700' }
              ].map(filter => (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value as any)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    activeFilter === filter.value 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105' 
                      : `${filter.color} hover:shadow-md`
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filtr kategorii */}
          <div>
            <h4 className="font-bold text-slate-800 mb-4">📦 Filtruj według kategorii:</h4>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as DonationCategory | 'all')}
              className="form-select w-full"
            >
              <option value="all">🔍 Wszystkie kategorie</option>
              {Object.entries(categoryIcons).map(([category, icon]) => (
                <option key={category} value={category}>
                  {icon} {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Statystyki */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center bg-red-50 rounded-lg p-3">
            <div className="text-2xl font-bold text-red-600">
              {getAllNeeds().filter(n => n.isUrgent).length}
            </div>
            <div className="text-xs text-red-600 font-medium">Pilnych potrzeb</div>
          </div>
          <div className="text-center bg-blue-50 rounded-lg p-3">
            <div className="text-2xl font-bold text-blue-600">
              {getAllNeeds().filter(n => !n.isUrgent).length}
            </div>
            <div className="text-xs text-blue-600 font-medium">Standardowych</div>
          </div>
          <div className="text-center bg-green-50 rounded-lg p-3">
            <div className="text-2xl font-bold text-green-600">{recipients.length}</div>
            <div className="text-xs text-green-600 font-medium">Odbiorców</div>
          </div>
          <div className="text-center bg-purple-50 rounded-lg p-3">
            <div className="text-2xl font-bold text-purple-600">
              {filteredNeeds.length}
            </div>
            <div className="text-xs text-purple-600 font-medium">Wyfiltrowanych</div>
          </div>
        </div>
      </div>

      {/* Lista potrzeb */}
      <div className="space-y-4">
        {filteredNeeds.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-xl border-4 border-gray-100">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Brak wyników</h3>
            <p className="text-slate-600">
              Spróbuj zmienić filtry lub sprawdź inne kategorie
            </p>
          </div>
        ) : (
          filteredNeeds.map((need, index) => (
            <div
              key={`${need.recipientId}-${index}`}
              className={`bg-white rounded-xl shadow-lg border-l-4 p-6 transition-all duration-300 hover:shadow-xl ${
                need.isUrgent 
                  ? 'border-red-500 bg-red-50/30' 
                  : 'border-blue-500 bg-blue-50/30'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{getRecipientTypeIcon(need.recipientType)}</span>
                    <div>
                      <h4 className="font-bold text-slate-800">{need.recipientName}</h4>
                      <span className="text-sm text-slate-500">{getRecipientTypeLabel(need.recipientType)}</span>
                    </div>
                    {need.isUrgent && (
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                        🚨 PILNE
                      </span>
                    )}
                  </div>
                  
                  <p className="text-slate-700 text-lg font-medium mb-4">{need.need}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {need.categories.slice(0, 3).map(category => (
                      <span 
                        key={category}
                        className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium"
                      >
                        {categoryIcons[category]} {category}
                      </span>
                    ))}
                    {need.categories.length > 3 && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        +{need.categories.length - 3} więcej
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="text-right">
                  <button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105">
                    💝 Pomóż
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Call to Action */}
      <div className="text-center">
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 border-4 border-purple-200">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">
            💡 Masz coś, czego potrzebują?
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            Sprawdź nasz formularz przekazania darów i pomóż spełnić marzenia potrzebujących
          </p>
          <button className="btn btn-primary">
            📝 Wypełnij formularz darów
          </button>
        </div>
      </div>
    </div>
  );
};

export default NeedsManager;