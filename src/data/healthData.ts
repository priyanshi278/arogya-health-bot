// Dummy health data for different pincodes - ArogyaAI prototype
export interface OutbreakAlert {
  id: string;
  disease: string;
  severity: 'low' | 'medium' | 'high';
  cases: number;
  description: string;
  preventiveMeasures: string[];
  lastUpdated: string;
}

export interface VaccineSchedule {
  id: string;
  vaccine: string;
  ageGroup: string;
  dueDate: string;
  location: string;
  description: string;
}

export interface EmergencyNumber {
  name: string;
  number: string;
  description: string;
}

export interface PincodeHealthData {
  pincode: string;
  areaName: string;
  outbreakAlerts: OutbreakAlert[];
  vaccineSchedules: VaccineSchedule[];
  emergencyNumbers: EmergencyNumber[];
  generalHealthTips: string[];
}

export const healthDataByPincode: Record<string, PincodeHealthData> = {
  '110001': {
    pincode: '110001',
    areaName: 'Connaught Place, New Delhi',
    outbreakAlerts: [
      {
        id: 'deng_110001_001',
        disease: 'Dengue',
        severity: 'high',
        cases: 45,
        description: 'Dengue outbreak reported in Connaught Place area with 45 confirmed cases in the last 2 weeks.',
        preventiveMeasures: [
          'Remove stagnant water from containers',
          'Use mosquito repellents',
          'Wear full-sleeve clothes',
          'Keep surroundings clean',
          'Seek immediate medical help if fever persists'
        ],
        lastUpdated: '2024-01-15'
      }
    ],
    vaccineSchedules: [
      {
        id: 'vac_110001_001',
        vaccine: 'COVID-19 Booster',
        ageGroup: '18+ years',
        dueDate: '2024-02-01',
        location: 'Primary Health Center, CP',
        description: 'COVID-19 booster dose available for adults above 18 years'
      },
      {
        id: 'vac_110001_002',
        vaccine: 'Hepatitis B',
        ageGroup: 'Newborns',
        dueDate: '2024-01-20',
        location: 'Government Hospital, Connaught Place',
        description: 'Hepatitis B vaccination for newborns'
      }
    ],
    emergencyNumbers: [
      {
        name: 'Ambulance',
        number: '108',
        description: '24/7 Emergency ambulance service'
      },
      {
        name: 'Police',
        number: '100',
        description: 'Delhi Police emergency helpline'
      },
      {
        name: 'Fire Brigade',
        number: '101',
        description: 'Delhi Fire Services'
      },
      {
        name: 'Health Helpline',
        number: '104',
        description: 'Health emergency and information'
      }
    ],
    generalHealthTips: [
      'Drink boiled or purified water',
      'Maintain personal hygiene',
      'Get regular health checkups',
      'Exercise daily for 30 minutes'
    ]
  },
  
  '200120': {
    pincode: '200120',
    areaName: 'Ghaziabad, UP',
    outbreakAlerts: [
      {
        id: 'covid_200120_001',
        disease: 'COVID-19',
        severity: 'medium',
        cases: 23,
        description: 'COVID-19 cases rising in Ghaziabad area with 23 new cases reported this week.',
        preventiveMeasures: [
          'Wear masks in public places',
          'Maintain social distancing',
          'Sanitize hands frequently',
          'Avoid crowded places',
          'Get vaccinated if eligible'
        ],
        lastUpdated: '2024-01-14'
      }
    ],
    vaccineSchedules: [
      {
        id: 'vac_200120_001',
        vaccine: 'COVID-19 Primary Dose',
        ageGroup: '12+ years',
        dueDate: '2024-01-25',
        location: 'Community Health Center, Ghaziabad',
        description: 'COVID-19 primary vaccination for citizens above 12 years'
      },
      {
        id: 'vac_200120_002',
        vaccine: 'Polio Drops',
        ageGroup: '0-5 years',
        dueDate: '2024-01-30',
        location: 'Anganwadi Centers, Ghaziabad',
        description: 'Pulse Polio vaccination drive for children'
      }
    ],
    emergencyNumbers: [
      {
        name: 'Ambulance',
        number: '108',
        description: '24/7 Emergency ambulance service'
      },
      {
        name: 'Police',
        number: '100',
        description: 'UP Police emergency helpline'
      },
      {
        name: 'Fire Brigade',
        number: '101',
        description: 'UP Fire Services'
      },
      {
        name: 'COVID Helpline',
        number: '104',
        description: 'COVID-19 information and support'
      }
    ],
    generalHealthTips: [
      'Boost immunity with nutritious food',
      'Practice respiratory hygiene',
      'Stay updated with health guidelines',
      'Consult doctors for any symptoms'
    ]
  },

  '400001': {
    pincode: '400001',
    areaName: 'Fort, Mumbai',
    outbreakAlerts: [
      {
        id: 'chik_400001_001',
        disease: 'Chikungunya',
        severity: 'medium',
        cases: 18,
        description: 'Chikungunya cases reported in Fort area with 18 confirmed cases.',
        preventiveMeasures: [
          'Eliminate mosquito breeding sites',
          'Use protective clothing',
          'Apply mosquito repellent',
          'Keep windows and doors closed during dawn and dusk',
          'Consult doctor for joint pain and fever'
        ],
        lastUpdated: '2024-01-13'
      }
    ],
    vaccineSchedules: [
      {
        id: 'vac_400001_001',
        vaccine: 'Influenza',
        ageGroup: '65+ years',
        dueDate: '2024-02-05',
        location: 'KEM Hospital, Mumbai',
        description: 'Annual influenza vaccination for senior citizens'
      }
    ],
    emergencyNumbers: [
      {
        name: 'Ambulance',
        number: '108',
        description: '24/7 Emergency ambulance service'
      },
      {
        name: 'Police',
        number: '100',
        description: 'Mumbai Police emergency helpline'
      },
      {
        name: 'Fire Brigade',
        number: '101',
        description: 'Mumbai Fire Brigade'
      },
      {
        name: 'Disaster Management',
        number: '108',
        description: 'Natural disaster emergency response'
      }
    ],
    generalHealthTips: [
      'Stay hydrated in humid weather',
      'Maintain clean environment',
      'Regular health screenings',
      'Follow balanced diet'
    ]
  },

  '600001': {
    pincode: '600001',
    areaName: 'Chennai Central',
    outbreakAlerts: [],
    vaccineSchedules: [
      {
        id: 'vac_600001_001',
        vaccine: 'Typhoid',
        ageGroup: '2+ years',
        dueDate: '2024-01-28',
        location: 'Government General Hospital, Chennai',
        description: 'Typhoid vaccination drive for residents'
      }
    ],
    emergencyNumbers: [
      {
        name: 'Ambulance',
        number: '108',
        description: '24/7 Emergency ambulance service'
      },
      {
        name: 'Police',
        number: '100',
        description: 'Tamil Nadu Police emergency helpline'
      },
      {
        name: 'Fire Brigade',
        number: '101',
        description: 'Chennai Fire Services'
      },
      {
        name: 'Women Helpline',
        number: '181',
        description: 'Women in distress helpline'
      }
    ],
    generalHealthTips: [
      'Consume home-cooked meals',
      'Avoid street food during monsoon',
      'Regular handwashing',
      'Stay indoors during peak pollution hours'
    ]
  }
};

export const getHealthDataByPincode = (pincode: string): PincodeHealthData | null => {
  return healthDataByPincode[pincode] || null;
};

export const getAllPincodes = (): string[] => {
  return Object.keys(healthDataByPincode);
};