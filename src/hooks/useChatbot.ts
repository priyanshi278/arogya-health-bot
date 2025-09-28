import { useState, useCallback } from "react";
import { Language, translate, detectIntent, translateArray, translatePreventiveMeasure } from "@/services/languageService";
import { getHealthDataByPincode, OutbreakAlert, VaccineSchedule, EmergencyNumber } from "@/data/healthData";

export interface ChatMessage {
  id: string;
  message: string;
  isUser: boolean;
  timestamp: Date;
}

export interface UserProfile {
  name: string;
  age: number;
  pincode: string;
}

type ConversationState = 'initial' | 'asking_name' | 'asking_age' | 'asking_pincode' | 'complete';

export const useChatbot = (language: Language) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversationState, setConversationState] = useState<ConversationState>('initial');
  const [userProfile, setUserProfile] = useState<Partial<UserProfile>>({});
  const [isTyping, setIsTyping] = useState(false);

  const addMessage = useCallback((message: string, isUser: boolean) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      message,
      isUser,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  }, []);

  const addBotMessageWithDelay = useCallback((message: string, delay: number = 1000) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addMessage(message, false);
    }, delay);
  }, [addMessage]);

  const formatOutbreakAlert = useCallback((alert: OutbreakAlert, lang: Language): string => {
    const severityEmoji = alert.severity === 'high' ? '🔴' : alert.severity === 'medium' ? '🟡' : '🟢';
    
    let response = `${severityEmoji} **${alert.disease}**\n`;
    response += `${translate('cases', lang)}: ${alert.cases}\n`;
    response += `${alert.description}\n\n`;
    response += `${translate('preventiveMeasuresTitle', lang)}\n`;
    
    alert.preventiveMeasures.forEach((measure, index) => {
      const translatedMeasure = translatePreventiveMeasure(measure, lang);
      response += `${index + 1}. ${translatedMeasure}\n`;
    });
    
    return response;
  }, []);

  const formatVaccineSchedule = useCallback((vaccine: VaccineSchedule, lang: Language): string => {
    let response = `💉 **${vaccine.vaccine}**\n`;
    response += `${translate('ageGroup', lang)}: ${vaccine.ageGroup}\n`;
    response += `${translate('date', lang)}: ${vaccine.dueDate}\n`;
    response += `${translate('location', lang)}: ${vaccine.location}\n`;
    response += `${vaccine.description}\n\n`;
    
    return response;
  }, []);

  const formatEmergencyNumber = useCallback((emergency: EmergencyNumber, lang: Language): string => {
    let response = `📞 **${emergency.name}**\n`;
    response += `Number: ${emergency.number}\n`;
    response += `${emergency.description}\n\n`;
    
    return response;
  }, []);

  const handleHealthQuery = useCallback((intent: string, lang: Language) => {
    const healthData = userProfile.pincode ? getHealthDataByPincode(userProfile.pincode) : null;
    
    if (!healthData) {
      const generalTips = translateArray('generalHealthTips', lang);
      let response = translate('pincodeNotFound', lang) + '\n\n';
      generalTips.forEach((tip, index) => {
        response += `${index + 1}. ${tip}\n`;
      });
      addBotMessageWithDelay(response);
      return;
    }

    switch (intent) {
      case 'outbreak':
        if (healthData.outbreakAlerts.length > 0) {
          let response = translate('outbreakAlertsTitle', lang) + '\n\n';
          healthData.outbreakAlerts.forEach(alert => {
            response += formatOutbreakAlert(alert, lang) + '\n';
          });
          addBotMessageWithDelay(response);
        } else {
          addBotMessageWithDelay(translate('noOutbreakAlerts', lang));
        }
        break;
        
      case 'vaccine':
        if (healthData.vaccineSchedules.length > 0) {
          let response = translate('vaccineScheduleTitle', lang) + '\n\n';
          healthData.vaccineSchedules.forEach(vaccine => {
            response += formatVaccineSchedule(vaccine, lang);
          });
          addBotMessageWithDelay(response);
        } else {
          addBotMessageWithDelay(translate('noVaccineSchedule', lang));
        }
        break;
        
      case 'health_tips':
        let response = translate('healthTipsTitle', lang) + '\n\n';
        healthData.generalHealthTips.forEach((tip, index) => {
          response += `${index + 1}. ${tip}\n`;
        });
        addBotMessageWithDelay(response);
        break;
        
      case 'emergency':
        if (healthData.emergencyNumbers.length > 0) {
          let response = translate('emergencyNumbersTitle', lang) + '\n\n';
          healthData.emergencyNumbers.forEach(emergency => {
            response += formatEmergencyNumber(emergency, lang);
          });
          addBotMessageWithDelay(response);
        } else {
          addBotMessageWithDelay(translate('noEmergencyNumbers', lang));
        }
        break;
        
      default:
        addBotMessageWithDelay(translate('didNotUnderstand', lang));
    }
  }, [userProfile.pincode, addBotMessageWithDelay, formatOutbreakAlert, formatVaccineSchedule, formatEmergencyNumber]);

  const processMessage = useCallback((message: string) => {
    addMessage(message, true);

    switch (conversationState) {
      case 'initial':
        const intent = detectIntent(message);
        if (intent === 'greeting') {
          addBotMessageWithDelay(translate('welcomeMessage', language));
          setTimeout(() => {
            addBotMessageWithDelay(translate('askName', language), 500);
            setConversationState('asking_name');
          }, 2000);
        } else {
          addBotMessageWithDelay(translate('welcomeMessage', language));
          setTimeout(() => {
            addBotMessageWithDelay(translate('askName', language), 500);
            setConversationState('asking_name');
          }, 2000);
        }
        break;

      case 'asking_name':
        setUserProfile(prev => ({ ...prev, name: message }));
        addBotMessageWithDelay(translate('askAge', language));
        setConversationState('asking_age');
        break;

      case 'asking_age':
        const age = parseInt(message);
        if (isNaN(age) || age < 0 || age > 120) {
          addBotMessageWithDelay("Please enter a valid age between 0-120 years.");
          return;
        }
        setUserProfile(prev => ({ ...prev, age }));
        addBotMessageWithDelay(translate('askPincode', language));
        setConversationState('asking_pincode');
        break;

      case 'asking_pincode':
        const pincode = message.replace(/\D/g, '');
        if (pincode.length !== 6) {
          addBotMessageWithDelay("Please enter a valid 6-digit pincode.");
          return;
        }
        setUserProfile(prev => ({ ...prev, pincode }));
        setConversationState('complete');
        
        let completeMessage = translate('profileComplete', language) + '\n\n';
        completeMessage += translate('optionOutbreakAlerts', language) + '\n';
        completeMessage += translate('optionVaccineSchedule', language) + '\n';
        completeMessage += translate('optionHealthTips', language) + '\n';
        completeMessage += translate('optionEmergencyNumbers', language);
        
        addBotMessageWithDelay(completeMessage);
        break;

      case 'complete':
        const queryIntent = detectIntent(message);
        if (queryIntent === 'continue') {
          let continueMessage = translate('chooseOption', language) + '\n\n';
          continueMessage += translate('optionOutbreakAlerts', language) + '\n';
          continueMessage += translate('optionVaccineSchedule', language) + '\n';
          continueMessage += translate('optionHealthTips', language) + '\n';
          continueMessage += translate('optionEmergencyNumbers', language);
          addBotMessageWithDelay(continueMessage);
        } else {
          handleHealthQuery(queryIntent, language);
        }
        break;
    }
  }, [conversationState, language, addMessage, addBotMessageWithDelay, handleHealthQuery]);

  return {
    messages,
    isTyping,
    conversationState,
    userProfile,
    processMessage
  };
};