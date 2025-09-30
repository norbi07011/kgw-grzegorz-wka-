export type Language = 'pl' | 'en';

export type Page = 'home' | 'about' | 'offer' | 'gallery' | 'join' | 'contact' | 'privacy' | 'statute' | 'charity' | 'catering';

// === SYSTEM CATERINGOWY === //

export type CateringServiceType = 
  | 'gotowanie-na-miejscu'
  | 'gotowe-posiłki'
  | 'obsługa-imprezy'
  | 'pomoc-organizacyjna'
  | 'wykładanie-potraw'
  | 'pełny-catering'
  | 'warsztaty-kulinarne'
  | 'catering-dietetyczny';

export type EventType = 
  | 'wesele'
  | 'chrzciny'
  | 'komunia'
  | 'urodziny'
  | 'rocznica'
  | 'spotkanie-firmowe'
  | 'konferencja'
  | 'piknik'
  | 'impreza-rodzinna'
  | 'wydarzenie-kulturalne'
  | 'inne';

export type CuisineType = 
  | 'tradycyjna-polska'
  | 'regionalna'
  | 'międzynarodowa'
  | 'wegetariańska'
  | 'wegańska'
  | 'bezglutenowa'
  | 'dietetyczna'
  | 'dla-dzieci';

export type ServiceStatus = 'dostępne' | 'zarezerwowane' | 'w-trakcie' | 'zakończone' | 'anulowane';

export interface ChefProfile {
  id: string;
  name: string;
  role: string;
  specialties: CuisineType[];
  experience: number; // lata doświadczenia
  description: string;
  avatar: string;
  skills: string[];
  certifications: string[];
  availableDays: string[];
  hourlyRate: number;
  isAvailable: boolean;
  portfolio: {
    dishName: string;
    image: string;
    description: string;
  }[];
}

export interface CateringService {
  id: string;
  type: CateringServiceType;
  name: string;
  description: string;
  icon: string;
  basePrice: number;
  priceUnit: string; // 'za osobę', 'za godzinę', 'ryczałt'
  minPeople: number;
  maxPeople: number;
  preparationTime: number; // dni z wyprzedzeniem
  duration: number; // godziny
  availableChefs: string[]; // IDs kucharek
  includes: string[];
  optionalExtras: {
    name: string;
    price: number;
    unit: string;
  }[];
  cuisineTypes: CuisineType[];
  suitableFor: EventType[];
}

export interface BookingRequest {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventDate: string;
  eventTime: string;
  eventDuration: number;
  eventLocation: string;
  eventType: EventType;
  guestCount: number;
  selectedServices: string[]; // IDs usług
  selectedChefs: string[]; // IDs kucharek
  selectedCuisine: CuisineType[];
  
  // Szczegóły wydarzenia
  specialRequests: string;
  dietaryRestrictions: string[];
  budget: {
    min: number;
    max: number;
  };
  
  // Preferencje
  preferredStyle: 'formalne' | 'nieformalne' | 'rodzinne' | 'eleganckie';
  hasKitchenAccess: boolean;
  needsEquipment: boolean;
  needsTableware: boolean;
  
  // Dodatkowe usługi
  needsDecorations: boolean;
  needsPhotographer: boolean;
  needsMusicService: boolean;
  
  // Status
  status: ServiceStatus;
  totalPrice: number;
  advancePayment: number;
  assignedChefs: string[];
  notes: string;
  
  // Zgody
  dataProcessingConsent: boolean;
  marketingConsent: boolean;
  termsAccepted: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string;
  dishes: MenuDish[];
}

export interface MenuDish {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  allergens: string[];
  price: number;
  preparationTime: number; // minuty
  difficulty: 'łatwe' | 'średnie' | 'trudne';
  category: string;
  image?: string;
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  isPopular: boolean;
  seasonality: string[];
}

export interface EventPackage {
  id: string;
  name: string;
  description: string;
  eventTypes: EventType[];
  services: string[]; // IDs usług
  sampleMenu: string[]; // IDs potraw
  price: number;
  minGuests: number;
  maxGuests: number;
  duration: number;
  includes: string[];
  image: string;
  isPopular: boolean;
}

export interface AvailabilitySlot {
  date: string;
  timeSlots: {
    start: string;
    end: string;
    isAvailable: boolean;
    assignedChef?: string;
    eventType?: string;
  }[];
}

// === SYSTEM CHARYTATYWNY === //

export type DonationCategory = 
  | 'odzież' 
  | 'zabawki' 
  | 'artykuły-szkolne' 
  | 'spożywcze' 
  | 'higieniczne' 
  | 'meble' 
  | 'elektronika' 
  | 'książki' 
  | 'artykuły-dla-zwierząt' 
  | 'inne';

export type DonationCondition = 'nowe' | 'bardzo-dobre' | 'dobre' | 'zadowalające';

export type RecipientType = 'dom-dziecka' | 'schronisko-zwierząt' | 'dom-seniora' | 'rodziny-potrzebujące' | 'inne';

export type DonationStatus = 'zgłoszone' | 'potwierdzone' | 'odebrane' | 'dostarczone' | 'anulowane';

export interface CharityRecipient {
  id: string;
  name: string;
  type: RecipientType;
  address: string;
  contactPerson: string;
  phone: string;
  email: string;
  description: string;
  currentNeeds: string[];
  urgentNeeds: string[];
  acceptedCategories: DonationCategory[];
  isVerified: boolean;
  image?: string;
  website?: string;
}

export interface StorageLocation {
  id: string;
  name: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  contactPerson: string;
  phone: string;
  openingHours: string;
  capacity: string;
  availableSpace: number; // w procentach
  acceptedCategories: DonationCategory[];
  isAccessible: boolean;
  hasColdStorage: boolean;
  instructions: string;
}

export interface DonationItem {
  id: string;
  category: DonationCategory;
  subcategory: string;
  description: string;
  condition: DonationCondition;
  quantity: number;
  unit: string;
  estimatedValue: number;
  images?: string[];
  expiryDate?: string; // dla artykułów spożywczych
  specialInstructions?: string;
}

export interface DonationFormData {
  // Dane osobowe darczyńcy
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  donorAddress: string;
  
  // Informacje o darach
  items: DonationItem[];
  
  // Preferencje przekazania
  preferredRecipient?: string; // ID odbiorcy
  preferredDeliveryDate: string;
  needsTransport: boolean;
  canDropOff: boolean;
  
  // Lokalizacja
  preferredStorageLocation?: string; // ID magazynu
  
  // Dostępność
  availableDays: string[]; // dni tygodnia
  availableTimeSlots: string[]; // przedziały godzinowe
  
  // Dodatkowe informacje
  specialRequests: string;
  isRecurringDonor: boolean;
  allowPublicRecognition: boolean;
  
  // Zgody
  dataProcessingConsent: boolean;
  contactConsent: boolean;
  saveDetails: boolean;
}

export interface CharityEvent {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  targetCategories: DonationCategory[];
  targetRecipients: string[]; // IDs odbiorców
  goalDescription: string;
  currentProgress: number; // w procentach
  image?: string;
  isActive: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  attachment?: File;
  consent: boolean;
  saveDetails: boolean;
}

export interface MembershipFormData {
  // Personal Data
  fullName: string;
  birthDate: string;
  address: string;
  phone: string;
  email: string;
  municipality: string;
  
  // Status & Interests
  ageGroup: '18+' | '13-17';
  skills: string[];
  otherSkill: string;
  experience: string;
  motivation: string;
  
  // Emergency Contact
  emergencyContactName: string;
  emergencyContactPhone: string;
  
  // Guardian (if underage)
  guardianName: string;
  guardianContact: string;
  guardianConsent: boolean;
  
  // Consents
  statuteConsent: boolean;
  dataProcessingConsent: boolean;
  feeConsent: boolean;
  participationConsent: boolean;
  signatureAlternative: boolean;
  saveDetails: boolean;
}


interface BaseOrderFormData {
  deliveryDate: string;
  deliveryMethod: 'pickup' | 'delivery';
  deliveryAddress: string;
  deliveryTime: string;
  occasion: string;
  specialNotes: string;
  allergies: string;
  
  // Customer
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  
  // Invoice
  wantsInvoice: boolean;
  companyName: string;
  vatId: string;
  companyAddress: string;

  // Consent
  consent: boolean;
  saveDetails: boolean;
}

export interface PierogiOrderFormData extends BaseOrderFormData {
  pierogiRuskie: number;
  pierogiKapusta: number;
}

export interface SmalecOrderFormData extends BaseOrderFormData {
    smalec: number;
}

export interface CakeOrderFormData extends BaseOrderFormData {
  // Typ produktu
  productType: 'tort' | 'placek' | 'ciasto';
  
  // Szczegóły tortu/placka
  cakeType: string; // np. "urodzinowy", "weselny", "komunijny"
  size: 'maly' | 'sredni' | 'duzy' | 'xl'; // rozmiar
  servings: number; // liczba porcji
  
  // Ciasto
  doughType: 'biszkopt' | 'kruche' | 'francuskie' | 'drożdżowe' | 'czekoladowe' | 'migdałowe' | 'inne';
  customDoughType: string;
  
  // Masa/krem
  fillingType: 'masło' | 'śmietanka' | 'sernik' | 'czekolada' | 'owoce' | 'mascarpone' | 'karmel' | 'inne';
  customFilling: string;
  
  // Smaki
  flavors: string[]; // wybrane smaki
  customFlavor: string;
  
  // Kolory
  mainColor: string;
  accentColors: string[];
  
  // Dekoracje
  decorationType: 'prosta' | 'średnia' | 'bogata' | 'ekskluzywna';
  decorationDetails: string;
  hasCandles: boolean;
  candleCount: number;
  hasWriting: boolean;
  writingText: string;
  writingColor: string;
  
  // Dodatkowe elementy
  hasFigurines: boolean;
  figurineDetails: string;
  hasFlowers: boolean;
  flowerType: string;
  hasPhoto: boolean;
  photoDescription: string;
  
  // Preferencje dietetyczne
  isGlutenFree: boolean;
  isVegan: boolean;
  isLactoseFree: boolean;
  isSugarFree: boolean;
  otherDietaryNeeds: string;
  
  // Budżet
  budgetRange: 'do-100' | '100-200' | '200-300' | '300-500' | 'powyzej-500';
  
  // Inspiracje
  inspiration: string; // opis lub link do zdjęcia
  referenceImage?: File;
}