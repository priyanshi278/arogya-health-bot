// Language service for ArogyaAI - Hindi/English translation
export type Language = 'en' | 'hi';

export interface Translation {
  en: string | string[] | Record<string, string>;
  hi: string | string[] | Record<string, string>;
}

export const translations: Record<string, Translation> = {
  // Welcome and introduction
  welcomeMessage: {
    en: "Welcome to ArogyaAI! 🌟 I'm your health awareness assistant. I can help you with outbreak alerts, vaccine schedules, and health tips for your area.",
    hi: "ArogyaAI में आपका स्वागत है! 🌟 मैं आपका स्वास्थ्य जागरूकता सहायक हूं। मैं आपके क्षेत्र के लिए Outbreak Alerts, vaccine schedules और स्वास्थ्य सुझाव दे सकता हूं।"
  },
  
  askName: {
    en: "To provide you with personalized health information, please tell me your name:",
    hi: "आपको व्यक्तिगत स्वास्थ्य जानकारी देने के लिए, कृपया अपना नाम बताएं:"
  },
  
  askAge: {
    en: "Thank you! Now, please tell me your age:",
    hi: "धन्यवाद! अब कृपया अपनी उम्र बताएं:"
  },
  
  askPincode: {
    en: "Great! Finally, please share your pincode so I can provide location-specific health information:",
    hi: "बहुत अच्छा! अंत में, कृपया अपना pincode बताएं ताकि मैं आपके क्षेत्र की स्वास्थ्य जानकारी दे सकूं:"
  },
  
  // Health information responses
  profileComplete: {
    en: "Perfect! I have your details. How can I help you today? You can ask me about:",
    hi: "बहुत बढ़िया! मेरे पास आपकी जानकारी है। आज मैं आपकी कैसे मदद कर सकता हूं? आप मुझसे इनके बारे में पूछ सकते हैं:"
  },
  
  optionOutbreakAlerts: {
    en: "• Outbreak alerts in your area",
    hi: "• आपके क्षेत्र में Outbreak alerts"
  },
  
  optionVaccineSchedule: {
    en: "• Vaccine schedules",
    hi: "• Vaccine schedules"
  },
  
  optionHealthTips: {
    en: "• General health tips",
    hi: "• सामान्य स्वास्थ्य सुझाव"
  },
  
  optionEmergencyNumbers: {
    en: "• Emergency numbers",
    hi: "• Emergency numbers"
  },
  
  // Outbreak alerts
  outbreakAlertsTitle: {
    en: "🚨 Current Outbreak Alerts for your area:",
    hi: "🚨 आपके क्षेत्र के लिए वर्तमान Outbreak Alerts:"
  },
  
  noOutbreakAlerts: {
    en: "✅ Good news! No outbreak alerts for your area currently.",
    hi: "✅ अच्छी खबर! आपके क्षेत्र के लिए फिलहाल कोई Outbreak Alert नहीं है।"
  },
  
  cases: {
    en: "Cases",
    hi: "मामले"
  },
  
  preventiveMeasuresTitle: {
    en: "🛡️ Preventive Measures:",
    hi: "🛡️ बचाव के उपाय:"
  },
  
  // Vaccine schedules
  vaccineScheduleTitle: {
    en: "💉 Upcoming Vaccine Schedules:",
    hi: "💉 आने वाले Vaccine Schedules:"
  },
  
  noVaccineSchedule: {
    en: "ℹ️ No upcoming vaccine schedules for your area.",
    hi: "ℹ️ आपके क्षेत्र के लिए कोई आगामी vaccine schedule नहीं है।"
  },
  
  ageGroup: {
    en: "Age Group",
    hi: "आयु समूह"
  },
  
  date: {
    en: "Date",
    hi: "तारीख"
  },
  
  location: {
    en: "Location",
    hi: "स्थान"
  },
  
  // Health tips
  healthTipsTitle: {
    en: "🌿 General Health Tips for your area:",
    hi: "🌿 आपके क्षेत्र के लिए सामान्य स्वास्थ्य सुझाव:"
  },
  
  // Emergency numbers
  emergencyNumbersTitle: {
    en: "🚨 Emergency Numbers for your area:",
    hi: "🚨 आपके क्षेत्र के लिए Emergency Numbers:"
  },
  
  noEmergencyNumbers: {
    en: "ℹ️ No emergency numbers available for your area.",
    hi: "ℹ️ आपके क्षेत्र के लिए कोई Emergency Numbers उपलब्ध नहीं हैं।"
  },
  
  // Continue conversation
  chooseOption: {
    en: "What else would you like to know? You can ask me about:",
    hi: "आप और क्या जानना चाहते हैं? आप मुझसे इनके बारे में पूछ सकते हैं:"
  },
  
  // Errors and fallbacks
  pincodeNotFound: {
    en: "I don't have specific health data for your pincode yet. Here are some general health tips:",
    hi: "मेरे पास आपके pincode के लिए अभी तक विशिष्ट स्वास्थ्य डेटा नहीं है। यहां कुछ सामान्य स्वास्थ्य सुझाव हैं:"
  },
  
  generalHealthTips: {
    en: [
      "Drink clean and safe water",
      "Wash hands frequently with soap",
      "Eat nutritious home-cooked meals",
      "Exercise regularly",
      "Get adequate sleep",
      "Visit doctor for regular checkups"
    ],
    hi: [
      "साफ और सुरक्षित पानी पिएं",
      "साबुन से हाथ बार-बार धोएं",
      "पौष्टिक घर का बना खाना खाएं",
      "नियमित व्यायाम करें",
      "पर्याप्त नींद लें",
      "नियमित जांच के लिए डॉक्टर से मिलें"
    ]
  },
  
  // Preventive measures translation mapping
  preventiveMeasures: {
    en: {
      "Remove stagnant water from containers": "Remove stagnant water from containers",
      "Use mosquito repellents": "Use mosquito repellents", 
      "Wear full-sleeve clothes": "Wear full-sleeve clothes",
      "Keep surroundings clean": "Keep surroundings clean",
      "Seek immediate medical help if fever persists": "Seek immediate medical help if fever persists",
      "Wear masks in public places": "Wear masks in public places",
      "Maintain social distancing": "Maintain social distancing",
      "Sanitize hands frequently": "Sanitize hands frequently",
      "Avoid crowded places": "Avoid crowded places",
      "Get vaccinated if eligible": "Get vaccinated if eligible",
      "Eliminate mosquito breeding sites": "Eliminate mosquito breeding sites",
      "Use protective clothing": "Use protective clothing",
      "Apply mosquito repellent": "Apply mosquito repellent",
      "Keep windows and doors closed during dawn and dusk": "Keep windows and doors closed during dawn and dusk",
      "Consult doctor for joint pain and fever": "Consult doctor for joint pain and fever"
    },
    hi: {
      "Remove stagnant water from containers": "बर्तनों से रुका हुआ पानी हटा दें",
      "Use mosquito repellents": "मच्छर भगाने वाली दवा का इस्तेमाल करें",
      "Wear full-sleeve clothes": "पूरी बाजू के कपड़े पहनें",
      "Keep surroundings clean": "आसपास की जगह को साफ रखें",
      "Seek immediate medical help if fever persists": "बुखार बना रहे तो तुरंत डॉक्टर से संपर्क करें",
      "Wear masks in public places": "सार्वजनिक स्थानों पर मास्क पहनें",
      "Maintain social distancing": "सामाजिक दूरी बनाए रखें",
      "Sanitize hands frequently": "हाथों को बार-बार साफ करें",
      "Avoid crowded places": "भीड़भाड़ वाली जगहों से बचें",
      "Get vaccinated if eligible": "योग्य होने पर Vaccine लगवाएं",
      "Eliminate mosquito breeding sites": "मच्छरों के प्रजनन स्थलों को खत्म करें",
      "Use protective clothing": "सुरक्षात्मक कपड़े पहनें",
      "Apply mosquito repellent": "मच्छर भगाने वाली दवा लगाएं",
      "Keep windows and doors closed during dawn and dusk": "सुबह और शाम के समय खिड़की और दरवाजे बंद रखें",
      "Consult doctor for joint pain and fever": "जोड़ों के दर्द और बुखार के लिए डॉक्टर से सलाह लें"
    }
  },
  
  didNotUnderstand: {
    en: "I didn't quite understand that. You can ask me about outbreak alerts, vaccine schedules, health tips, or emergency numbers.",
    hi: "मैं यह पूरी तरह से समझ नहीं पाया। आप मुझसे Outbreak alerts, vaccine schedules, स्वास्थ्य सुझाव या Emergency numbers के बारे में पूछ सकते हैं।"
  },
  
  // Common words that should remain in English
  hi: {
    en: "Hi",
    hi: "नमस्ते"
  },
  
  hello: {
    en: "Hello",
    hi: "नमस्कार"
  },
  
  namaste: {
    en: "Namaste",
    hi: "नमस्ते"
  }
};

export const translate = (key: string, language: Language): string => {
  const translation = translations[key];
  if (!translation) return key;
  const result = translation[language] || translation.en;
  
  if (typeof result === 'string') {
    return result;
  } else if (Array.isArray(result)) {
    return result.join('\n');
  } else {
    return key; // For Record<string, string> types, return key as fallback
  }
};

export const translateArray = (key: string, language: Language): string[] => {
  const translation = translations[key];
  if (!translation) return [key];
  const result = translation[language] || translation.en;
  
  if (Array.isArray(result)) {
    return result;
  } else if (typeof result === 'string') {
    return [result];
  } else {
    return [key]; // For Record<string, string> types, return key as fallback
  }
};

// Helper function to translate preventive measures
export const translatePreventiveMeasure = (measure: string, language: Language): string => {
  const preventiveMeasuresMap = translations.preventiveMeasures[language];
  if (typeof preventiveMeasuresMap === 'object' && !Array.isArray(preventiveMeasuresMap)) {
    return preventiveMeasuresMap[measure] || measure;
  }
  return measure;
};

// Helper function to detect if user is asking for specific information
export const detectIntent = (message: string): 'greeting' | 'outbreak' | 'vaccine' | 'health_tips' | 'emergency' | 'continue' | 'unknown' => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hi') || lowerMessage.includes('hello') || lowerMessage.includes('namaste') || lowerMessage.includes('नमस्ते')) {
    return 'greeting';
  }
  
  if (lowerMessage.includes('okay') || lowerMessage.includes('ok') || lowerMessage.includes('ठीक है') || lowerMessage.includes('अच्छा')) {
    return 'continue';
  }
  
  if (lowerMessage.includes('outbreak') || lowerMessage.includes('alert') || lowerMessage.includes('disease') || 
      lowerMessage.includes('dengue') || lowerMessage.includes('covid') || lowerMessage.includes('chikungunya')) {
    return 'outbreak';
  }
  
  if (lowerMessage.includes('vaccine') || lowerMessage.includes('vaccination') || lowerMessage.includes('immunization')) {
    return 'vaccine';
  }
  
  if (lowerMessage.includes('health') || lowerMessage.includes('tips') || lowerMessage.includes('advice') || 
      lowerMessage.includes('स्वास्थ्य') || lowerMessage.includes('सुझाव')) {
    return 'health_tips';
  }
  
  if (lowerMessage.includes('emergency') || lowerMessage.includes('help') || lowerMessage.includes('urgent') || 
      lowerMessage.includes('एमरजेंसी') || lowerMessage.includes('मदद')) {
    return 'emergency';
  }
  
  return 'unknown';
};