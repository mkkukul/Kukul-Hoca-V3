/**
 * KUKUL HOCA V3 - BİRLEŞİK VERİ YAPISI
 */

// 1. GÖREVLER PDF'İNDEKİ METODOLOJİLER
// PDF'deki 21+ aracı sistemin tanıyabileceği bir tip haline getirdik 
export type EducationalMethod = 
  | 'Podcast Oluşturucu' | 'Sunum Oluşturucu' | 'Etkileşimli Materyal' 
  | 'Kelimeler Rehberi' | 'Metin Özetleyici' | 'Metin Seviye Ayarlayıcı' 
  | 'Hayal Atölyesi' | 'Telaffuz Değerlendirici' | 'Farklılaştırma Eşitleyici' 
  | 'KWHLAQ Tablosu' | '4MAT Öğretim Modeli' | 'Beş Giriş Noktası' 
  | 'Düşünce Noktaları' | 'Tic-Tac-Toe Seçim Panosu' | 'Kademeli Ders Planı' 
  | 'RAFT' | 'Gerçek Dünya Bağlantıları' | 'Ders Kancaları' 
  | 'Seçim Panoları' | 'Sınıf Yönetimi' | 'Transfer Görevleri' 
  | 'Proje Tabanlı Öğrenme' | 'İş Birlikli Öğrenme';

// 2. ÖĞRENCİ VE SINAV BİLGİSİ
export interface StudentInfo {
  ad_soyad: string;
  sube: string | null;
  numara: string | null;
  sinif_seviyesi: 'LGS' | 'YKS'; // Analiz modunu belirlemek için
}

// 3. KONU ANALİZİ (Hibrit Yapı)
export interface TopicAnalysis {
  ders: string;
  konu: string;
  dogru: number;
  yanlis: number;
  bos: number;
  basari_yuzdesi: number;
  kayip_puan: number; // LGS katsayıları veya YKS net kaybı
  durum: 'Mükemmel' | 'İyi' | 'Geliştirilmeli' | 'Kritik'; 
}

// 4. AKILLI ÇALIŞMA PLANI (Görevler PDF Entegrasyonu)
export interface ActionItem {
  konu: string;
  ders: string;
  sebep: string; 
  tavsiye: string; 
  oncelik: 1 | 2 | 3; // 1: Acil, 2: Önemli, 3: Tekrar
  onem_derecesi: number; // 1-10 arası etki puanı
  gorev_tipi: EducationalMethod; // PDF'deki metodolojilerden seçilecek 
}

// 5. ANA ANALİZ SONUCU
export interface UnifiedAnalysis {
  id?: string;
  savedAt?: number;
  ogrenci_bilgi: StudentInfo;
  executive_summary: {
    mevcut_durum: string; // HTML içerikli özet
    guclu_yonler: string[];
    zayif_yonler: string[];
    performans_skoru: number; // LGS yüzdelik veya YKS puanı
  };
  exams_history: any[]; // Geçmiş sınav trendleri
  konu_analizi: TopicAnalysis[];
  calisma_plani: ActionItem[];
  simulasyon: any; // Gelecek senaryoları
}
