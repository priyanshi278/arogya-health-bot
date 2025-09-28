import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";

interface ChatBubbleProps {
  message: string;
  isUser: boolean;
  timestamp: Date;
  isTyping?: boolean;
}

export const ChatBubble = ({ message, isUser, timestamp, isTyping = false }: ChatBubbleProps) => {
  return (
    <div className={cn(
      "flex w-full mb-4 chat-bubble-enter items-end gap-2",
      isUser ? "justify-end" : "justify-start"
    )}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 bg-chat-bot-bg rounded-full flex items-center justify-center mb-1">
          <Bot size={16} className="text-chat-bot-text" />
        </div>
      )}
      <div className={cn(
        "max-w-[80%] px-4 py-3 rounded-2xl shadow-sm relative",
        isUser ? "chat-user-bubble rounded-br-md" : "chat-bot-bubble rounded-bl-md",
        isTyping && "typing-indicator"
      )}>
        {isTyping ? (
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        ) : (
          <>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
            <span className={cn(
              "text-xs mt-2 block opacity-70",
              isUser ? "text-chat-user-text" : "text-chat-bot-text"
            )}>
              {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </>
        )}
      </div>
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 bg-chat-user-bg rounded-full flex items-center justify-center mb-1">
          <User size={16} className="text-chat-user-text" />
        </div>
      )}
    </div>
  );
};