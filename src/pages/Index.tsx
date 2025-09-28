import { useState, useEffect, useRef } from "react";
import { ChatBubble } from "@/components/chat/ChatBubble";
import { ChatInput } from "@/components/chat/ChatInput";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { useChatbot } from "@/hooks/useChatbot";
import { Language } from "@/services/languageService";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [isListening, setIsListening] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  const { messages, isTyping, processMessage } = useChatbot(currentLanguage);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleLanguageToggle = () => {
    const newLanguage = currentLanguage === 'en' ? 'hi' : 'en';
    setCurrentLanguage(newLanguage);
    toast({
      title: newLanguage === 'en' ? "Language switched to English" : "भाषा हिंदी में बदली गई",
      duration: 2000,
    });
  };

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    toast({
      title: isListening ? "Voice recording stopped" : "Voice recording started",
      description: "Voice feature is in development for prototype",
      duration: 2000,
    });
  };

  const handleSendMessage = (message: string) => {
    processMessage(message);
  };

  return (
    <div className="flex flex-col h-screen bg-chat-bg">
      <ChatHeader 
        currentLanguage={currentLanguage}
        onLanguageToggle={handleLanguageToggle}
      />
      
      <div className="flex-1 overflow-hidden flex flex-col">
        <div 
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto px-4 py-4 chat-container"
        >
          {messages.length === 0 && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center max-w-md">
                <div className="mb-4 p-4 bg-white/80 rounded-full inline-block">
                  <div className="w-12 h-12 bg-health-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-xl">🤖</span>
                  </div>
                </div>
                <h2 className="text-lg font-semibold mb-2 text-foreground">
                  {currentLanguage === 'en' ? 'Welcome to ArogyaAI' : 'ArogyaAI में आपका स्वागत है'}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {currentLanguage === 'en' 
                    ? 'Say "Hi" to start getting personalized health information for your area'
                    : '"नमस्ते" कहें और अपने क्षेत्र की व्यक्तिगत स्वास्थ्य जानकारी पाना शुरू करें'
                  }
                </p>
              </div>
            </div>
          )}
          
          {messages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message.message}
              isUser={message.isUser}
              timestamp={message.timestamp}
            />
          ))}
          
          {isTyping && (
            <ChatBubble
              message=""
              isUser={false}
              timestamp={new Date()}
              isTyping={true}
            />
          )}
        </div>
        
        <ChatInput
          onSendMessage={handleSendMessage}
          onVoiceToggle={handleVoiceToggle}
          isListening={isListening}
          placeholder={
            currentLanguage === 'en' 
              ? "Type your message..." 
              : "अपना संदेश टाइप करें..."
          }
        />
      </div>
    </div>
  );
};

export default Index;
