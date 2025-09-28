import { Button } from "@/components/ui/button";
import { Languages, Stethoscope } from "lucide-react";
import { Language } from "@/services/languageService";
import { cn } from "@/lib/utils";

interface ChatHeaderProps {
  currentLanguage: Language;
  onLanguageToggle: () => void;
}

export const ChatHeader = ({ currentLanguage, onLanguageToggle }: ChatHeaderProps) => {
  return (
    <div className="bg-health-primary text-black p-4 flex items-center justify-between shadow-lg">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-white/20 rounded-full">
          <Stethoscope className="h-6 w-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg  text-black">ArogyaAI</h1>
          <p className="text-sm opacity-90  text-black">Health Awareness Assistant</p>
        </div>
      </div>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={onLanguageToggle}
        className={cn(
          "text-black hover:bg-white/20 flex items-center space-x-2",
          "border border-white/30"
        )}
      >
        <Languages className="h-4 w-4" />
        <span className="font-medium">
          {currentLanguage === 'en' ? 'EN' : 'हिं'}
        </span>
      </Button>
    </div>
  );
};