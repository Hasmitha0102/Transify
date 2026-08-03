// UI Interface Translations Dictionary for Translify

export type UIStringKey =
  | 'brandName'
  | 'navHome'
  | 'navTextTranslator'
  | 'navImageTranslator'
  | 'navVoiceTranslator'
  | 'navHistory'
  | 'navAbout'
  | 'navProfile'
  | 'navSettings'
  | 'navLogout'
  | 'navSignIn'
  | 'navSignUp'
  | 'btnTranslate'
  | 'btnTranslating'
  | 'btnCopy'
  | 'btnCopied'
  | 'btnClear'
  | 'btnDownload'
  | 'btnSwap'
  | 'btnSave'
  | 'btnEditProfile'
  | 'btnChangePassword'
  | 'lblSourceLanguage'
  | 'lblTargetLanguage'
  | 'lblAutoDetect'
  | 'lblTextLength'
  | 'lblWords'
  | 'lblCharacters'
  | 'lblHistoryTitle'
  | 'lblSearchHistory'
  | 'lblFilterCategory'
  | 'lblClearHistory'
  | 'lblNoHistory'
  | 'lblProfileTitle'
  | 'lblPersonalDetails'
  | 'lblFullName'
  | 'lblEmail'
  | 'lblMobile'
  | 'lblLocation'
  | 'lblPreferredLanguage'
  | 'lblMemberSince'
  | 'lblLastLogin'
  | 'lblStatsTitle'
  | 'lblTextTranslations'
  | 'lblImageTranslations'
  | 'lblVoiceTranslations'
  | 'lblFavoriteLanguage'
  | 'lblLastTranslation'
  | 'lblNoData'
  | 'lblNoTranslationYet'
  | 'lblSettingsTitle'
  | 'lblChooseAvatar'
  | 'lblAppearance'
  | 'lblDarkTheme'
  | 'lblLightTheme'
  | 'footerTagline'
  | 'footerRights';

const UI_DICTIONARY: Record<string, Partial<Record<UIStringKey, string>>> = {
  en: {
    brandName: 'Translify',
    navHome: 'Home',
    navTextTranslator: 'Text Translator',
    navImageTranslator: 'Image Translator',
    navVoiceTranslator: 'Voice Translator',
    navHistory: 'History',
    navAbout: 'About',
    navProfile: 'Profile',
    navSettings: 'Settings',
    navLogout: 'Logout',
    navSignIn: 'Sign In',
    navSignUp: 'Sign Up',
    btnTranslate: 'Translate',
    btnTranslating: 'Translating...',
    btnCopy: 'Copy',
    btnCopied: 'Copied!',
    btnClear: 'Clear',
    btnDownload: 'Download TXT',
    btnSwap: 'Swap Languages',
    btnSave: 'Save Settings',
    btnEditProfile: 'Edit Profile',
    btnChangePassword: 'Change Password',
    lblSourceLanguage: 'Source Language',
    lblTargetLanguage: 'Target Language',
    lblAutoDetect: 'Auto Detect',
    lblTextLength: 'Text Length',
    lblWords: 'words',
    lblCharacters: 'characters',
    lblHistoryTitle: 'Translation Vault & History',
    lblSearchHistory: 'Search translations...',
    lblFilterCategory: 'All Categories',
    lblClearHistory: 'Clear History',
    lblNoHistory: 'No translation records found in vault',
    lblProfileTitle: 'User Profile & Details',
    lblPersonalDetails: 'Personal Details & Location',
    lblFullName: 'Full Name',
    lblEmail: 'Email Address',
    lblMobile: 'Mobile Number',
    lblLocation: 'Village / City',
    lblPreferredLanguage: 'Preferred Website Language',
    lblMemberSince: 'Member Since',
    lblLastLogin: 'Last Login',
    lblStatsTitle: 'Translation Metrics & Real Statistics',
    lblTextTranslations: 'Total Text Translations',
    lblImageTranslations: 'Total Image Translations',
    lblVoiceTranslations: 'Total Voice Translations',
    lblFavoriteLanguage: 'Favorite Language',
    lblLastTranslation: 'Last Translation',
    lblNoData: 'No Data Yet',
    lblNoTranslationYet: 'No Translation Yet',
    lblSettingsTitle: 'Application & Account Settings',
    lblChooseAvatar: 'Choose Profile Avatar',
    lblAppearance: 'Appearance & Theme',
    lblDarkTheme: 'Dark Theme',
    lblLightTheme: 'Light Theme',
    footerTagline: 'Multilingual neural translation platform for instant text, OCR image, and speech translation.',
    footerRights: 'All rights reserved.'
  },
  es: {
    brandName: 'Translify',
    navHome: 'Inicio',
    navTextTranslator: 'Traductor de Texto',
    navImageTranslator: 'Traductor de Imagen',
    navVoiceTranslator: 'Traductor de Voz',
    navHistory: 'Historial',
    navAbout: 'Acerca de',
    navProfile: 'Perfil',
    navSettings: 'Ajustes',
    navLogout: 'Cerrar Sesión',
    navSignIn: 'Iniciar Sesión',
    navSignUp: 'Registrarse',
    btnTranslate: 'Traducir',
    btnTranslating: 'Traduciendo...',
    btnCopy: 'Copiar',
    btnCopied: '¡Copiado!',
    btnClear: 'Limpiar',
    btnDownload: 'Descargar TXT',
    btnSwap: 'Intercambiar Idiomas',
    btnSave: 'Guardar Ajustes',
    btnEditProfile: 'Editar Perfil',
    btnChangePassword: 'Cambiar Contraseña',
    lblSourceLanguage: 'Idioma de Origen',
    lblTargetLanguage: 'Idioma de Destino',
    lblAutoDetect: 'Detección Automática',
    lblTextLength: 'Longitud del Texto',
    lblWords: 'palabras',
    lblCharacters: 'caracteres',
    lblHistoryTitle: 'Bóveda de Traducciones e Historial',
    lblSearchHistory: 'Buscar traducciones...',
    lblFilterCategory: 'Todas las Categorías',
    lblClearHistory: 'Borrar Historial',
    lblNoHistory: 'No se encontraron registros de traducción',
    lblProfileTitle: 'Perfil y Detalles de Usuario',
    lblPersonalDetails: 'Detalles Personales y Ubicación',
    lblFullName: 'Nombre Completo',
    lblEmail: 'Correo Electrónico',
    lblMobile: 'Número de Teléfono',
    lblLocation: 'Pueblo / Ciudad',
    lblPreferredLanguage: 'Idioma del Sitio Web',
    lblMemberSince: 'Miembro Desde',
    lblLastLogin: 'Último Acceso',
    lblStatsTitle: 'Métricas de Traducción',
    lblTextTranslations: 'Traducciones de Texto',
    lblImageTranslations: 'Traducciones de Imagen',
    lblVoiceTranslations: 'Traducciones de Voz',
    lblFavoriteLanguage: 'Idioma Favorito',
    lblLastTranslation: 'Última Traducción',
    lblNoData: 'Sin Datos Aún',
    lblNoTranslationYet: 'Sin Traducción Aún',
    lblSettingsTitle: 'Configuración de la Aplicación',
    lblChooseAvatar: 'Elegir Avatar de Perfil',
    lblAppearance: 'Apariencia y Tema',
    lblDarkTheme: 'Tema Oscuro',
    lblLightTheme: 'Tema Claro',
    footerTagline: 'Plataforma de traducción neuronal multilingüe para texto, OCR e voz.',
    footerRights: 'Todos los derechos reservados.'
  },
  fr: {
    brandName: 'Translify',
    navHome: 'Accueil',
    navTextTranslator: 'Traducteur de Texte',
    navImageTranslator: 'Traducteur d\'Image',
    navVoiceTranslator: 'Traducteur Vocal',
    navHistory: 'Historique',
    navAbout: 'À propos',
    navProfile: 'Profil',
    navSettings: 'Paramètres',
    navLogout: 'Déconnexion',
    navSignIn: 'Connexion',
    navSignUp: 'Inscription',
    btnTranslate: 'Traduire',
    btnTranslating: 'Traduction...',
    btnCopy: 'Copier',
    btnCopied: 'Copié!',
    btnClear: 'Effacer',
    btnDownload: 'Télécharger TXT',
    btnSwap: 'Échanger les Langues',
    btnSave: 'Enregistrer',
    btnEditProfile: 'Modifier le Profil',
    btnChangePassword: 'Changer le Mot de Passe',
    lblSourceLanguage: 'Langue Source',
    lblTargetLanguage: 'Langue Cible',
    lblAutoDetect: 'Détection Automatique',
    lblTextLength: 'Longueur du Texte',
    lblWords: 'mots',
    lblCharacters: 'caractères',
    lblHistoryTitle: 'Historique des Traductions',
    lblSearchHistory: 'Rechercher une traduction...',
    lblFilterCategory: 'Toutes Catégories',
    lblClearHistory: 'Effacer l\'Historique',
    lblNoHistory: 'Aucune traduction enregistrée',
    lblProfileTitle: 'Profil Utilisateur',
    lblPersonalDetails: 'Détails Personnels et Localisation',
    lblFullName: 'Nom Complet',
    lblEmail: 'Adresse Email',
    lblMobile: 'Numéro de Téléphone',
    lblLocation: 'Village / Ville',
    lblPreferredLanguage: 'Langue Préférée du Site',
    lblMemberSince: 'Membre Depuis',
    lblLastLogin: 'Dernière Connexion',
    lblStatsTitle: 'Statistiques de Traduction',
    lblTextTranslations: 'Traductions de Texte',
    lblImageTranslations: 'Traductions d\'Image',
    lblVoiceTranslations: 'Traductions Vocales',
    lblFavoriteLanguage: 'Langue Préférée',
    lblLastTranslation: 'Dernière Traduction',
    lblNoData: 'Aucune donnée',
    lblNoTranslationYet: 'Aucune traduction',
    lblSettingsTitle: 'Paramètres de l\'Application',
    lblChooseAvatar: 'Choisir un Avatar',
    lblAppearance: 'Apparence et Thème',
    lblDarkTheme: 'Thème Sombre',
    lblLightTheme: 'Thème Clair',
    footerTagline: 'Plateforme de traduction neuronale multilingue.',
    footerRights: 'Tous droits réservés.'
  },
  de: {
    brandName: 'Translify',
    navHome: 'Startseite',
    navTextTranslator: 'Textübersetzer',
    navImageTranslator: 'Bildübersetzer',
    navVoiceTranslator: 'Sprachübersetzer',
    navHistory: 'Verlauf',
    navAbout: 'Über uns',
    navProfile: 'Profil',
    navSettings: 'Einstellungen',
    navLogout: 'Abmelden',
    navSignIn: 'Anmelden',
    navSignUp: 'Registrieren',
    btnTranslate: 'Übersetzen',
    btnTranslating: 'Übersetze...',
    btnCopy: 'Kopieren',
    btnCopied: 'Kopiert!',
    btnClear: 'Löschen',
    btnDownload: 'TXT Herunterladen',
    btnSwap: 'Sprachen Tauschen',
    btnSave: 'Speichern',
    btnEditProfile: 'Profil Bearbeiten',
    btnChangePassword: 'Passwort Ändern',
    lblSourceLanguage: 'Quellsprache',
    lblTargetLanguage: 'Zielsprache',
    lblAutoDetect: 'Automatisch Erkennen',
    lblTextLength: 'Textlänge',
    lblWords: 'Wörter',
    lblCharacters: 'Zeichen',
    lblHistoryTitle: 'Übersetzungsverlauf',
    lblSearchHistory: 'Suchen...',
    lblFilterCategory: 'Alle Kategorien',
    lblClearHistory: 'Verlauf Löschen',
    lblNoHistory: 'Keine Übersetzungen vorhanden',
    lblProfileTitle: 'Benutzerprofil',
    lblPersonalDetails: 'Persönliche Daten & Ort',
    lblFullName: 'Vollständiger Name',
    lblEmail: 'E-Mail-Adresse',
    lblMobile: 'Handynummer',
    lblLocation: 'Dorf / Stadt',
    lblPreferredLanguage: 'Bevorzugte Sprache',
    lblMemberSince: 'Mitglied Seit',
    lblLastLogin: 'Letzte Anmeldung',
    lblStatsTitle: 'Übersetzungsstatistiken',
    lblTextTranslations: 'Text-Übersetzungen',
    lblImageTranslations: 'Bild-Übersetzungen',
    lblVoiceTranslations: 'Sprach-Übersetzungen',
    lblFavoriteLanguage: 'Lieblingssprache',
    lblLastTranslation: 'Letzte Übersetzung',
    lblNoData: 'Noch Keine Daten',
    lblNoTranslationYet: 'Noch Keine Übersetzung',
    lblSettingsTitle: 'Einstellungen',
    lblChooseAvatar: 'Avatar Auswählen',
    lblAppearance: 'Erscheinungsbild',
    lblDarkTheme: 'Dunkles Thema',
    lblLightTheme: 'Helles Thema',
    footerTagline: 'Mehrsprachige neuronale Übersetzungsplattform.',
    footerRights: 'Alle Rechte vorbehalten.'
  },
  hi: {
    brandName: 'Translify',
    navHome: 'होम',
    navTextTranslator: 'टेक्स्ट अनुवादक',
    navImageTranslator: 'इमेज अनुवादक',
    navVoiceTranslator: 'वॉयस अनुवादक',
    navHistory: 'इतिहास',
    navAbout: 'हमारे बारे में',
    navProfile: 'प्रोफ़ाइल',
    navSettings: 'सेटिंग्स',
    navLogout: 'लॉग आउट',
    navSignIn: 'साइन इन',
    navSignUp: 'साइन अप',
    btnTranslate: 'अनुवाद करें',
    btnTranslating: 'अनुवाद हो रहा है...',
    btnCopy: 'कॉपी करें',
    btnCopied: 'कॉपी हो गया!',
    btnClear: 'साफ़ करें',
    btnDownload: 'TXT डाउनलोड करें',
    btnSwap: 'भाषा बदलें',
    btnSave: 'सेव करें',
    btnEditProfile: 'प्रोफ़ाइल एडिट करें',
    btnChangePassword: 'पासवर्ड बदलें',
    lblSourceLanguage: 'मूल भाषा',
    lblTargetLanguage: 'लक्ष्य भाषा',
    lblAutoDetect: 'ऑटो डिटेक्ट',
    lblTextLength: 'शब्द संख्या',
    lblWords: 'शब्द',
    lblCharacters: 'अक्षर',
    lblHistoryTitle: 'अनुवाद इतिहास',
    lblSearchHistory: 'खोजें...',
    lblFilterCategory: 'सभी श्रेणियां',
    lblClearHistory: 'इतिहास साफ़ करें',
    lblNoHistory: 'कोई इतिहास रिकॉर्ड नहीं मिला',
    lblProfileTitle: 'उपयोगकर्ता प्रोफ़ाइल',
    lblPersonalDetails: 'व्यक्तिगत जानकारी और स्थान',
    lblFullName: 'पूरा नाम',
    lblEmail: 'ईमेल पता',
    lblMobile: 'मोबाइल नंबर',
    lblLocation: 'गांव / शहर',
    lblPreferredLanguage: 'पसंदीदा वेबसाइट भाषा',
    lblMemberSince: 'सदस्यता तिथि',
    lblLastLogin: 'अंतिम लॉगिन',
    lblStatsTitle: 'अनुवाद आंकड़े',
    lblTextTranslations: 'कुल टेक्स्ट अनुवाद',
    lblImageTranslations: 'कुल इमेज अनुवाद',
    lblVoiceTranslations: 'कुल वॉयस अनुवाद',
    lblFavoriteLanguage: 'पसंदीदा भाषा',
    lblLastTranslation: 'अंतिम अनुवाद',
    lblNoData: 'अभी कोई डेटा नहीं',
    lblNoTranslationYet: 'अभी कोई अनुवाद नहीं',
    lblSettingsTitle: 'एप्लिकेशन सेटिंग्स',
    lblChooseAvatar: 'प्रोफ़ाइल अवतार चुनें',
    lblAppearance: 'थीम',
    lblDarkTheme: 'डार्क थीम',
    lblLightTheme: 'लाइट थीम',
    footerTagline: 'न्यूरल न्यूरल बहुभाषी अनुवाद प्लेटफॉर्म।',
    footerRights: 'सर्वाधिकार सुरक्षित।'
  }
};

export const getUIString = (langCode: string | undefined, key: UIStringKey): string => {
  const lang = (langCode || 'en').toLowerCase().substring(0, 2);
  const dict = UI_DICTIONARY[lang] || UI_DICTIONARY['en'];
  return dict[key] || UI_DICTIONARY['en'][key] || key;
};
