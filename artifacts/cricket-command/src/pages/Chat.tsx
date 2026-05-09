import React, { useState, useEffect, useRef } from "react";
import { 
  useListChatChannels, 
  getListChatChannelsQueryKey,
  useGetChannelMessages,
  getGetChannelMessagesQueryKey,
  useSendMessage,
  useAiQuery
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Bot, Hash, User, ShieldAlert } from "lucide-react";
import { format } from "date-fns";

export function Chat() {
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const { data: channels, isLoading: loadingChannels } = useListChatChannels({
    query: { queryKey: getListChatChannelsQueryKey() }
  });

  useEffect(() => {
    if (channels && channels.length > 0 && !activeChannelId) {
      setActiveChannelId(channels[0].id);
    }
  }, [channels, activeChannelId]);

  const { data: messages, isLoading: loadingMessages } = useGetChannelMessages(activeChannelId || "", {
    query: {
      enabled: !!activeChannelId,
      queryKey: getGetChannelMessagesQueryKey(activeChannelId || ""),
      refetchInterval: 3000 // Poll for new messages
    }
  });

  const activeChannel = channels?.find(c => c.id === activeChannelId);

  const sendMessageMutation = useSendMessage({
    mutation: {
      onSuccess: () => {
        setMessage("");
        queryClient.invalidateQueries({ queryKey: getGetChannelMessagesQueryKey(activeChannelId || "") });
      }
    }
  });

  const aiQueryMutation = useAiQuery({
    mutation: {
      onSuccess: (data) => {
        setMessage("");
        // AI queries return directly, but they are also persisted in the chat channel if implemented on backend
        // We'll invalidate to fetch the new messages
        queryClient.invalidateQueries({ queryKey: getGetChannelMessagesQueryKey(activeChannelId || "") });
      }
    }
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !activeChannelId) return;

    if (activeChannel?.type === 'ai_assistant') {
      aiQueryMutation.mutate({ data: { question: message } });
    } else {
      sendMessageMutation.mutate({
        channelId: activeChannelId,
        data: {
          content: message,
          senderName: "Admin User",
          senderRole: "admin"
        }
      });
    }
  };

  if (loadingChannels) return <div className="p-8 text-center">Loading channels...</div>;

  return (
    <div className="flex h-[calc(100vh-8rem)] bg-card border rounded-xl overflow-hidden shadow-sm">
      {/* Sidebar */}
      <div className="w-64 border-r bg-muted/20 flex flex-col">
        <div className="p-4 border-b font-semibold tracking-tight">Channels</div>
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {channels?.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setActiveChannelId(channel.id)}
                className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors ${
                  activeChannelId === channel.id 
                    ? "bg-primary text-primary-foreground font-medium" 
                    : "hover:bg-accent text-foreground"
                }`}
              >
                {channel.type === 'ai_assistant' ? <Bot className="h-4 w-4" /> : <Hash className="h-4 w-4" />}
                <span className="truncate">{channel.name}</span>
                {channel.unreadCount > 0 && activeChannelId !== channel.id && (
                  <span className="ml-auto bg-destructive text-destructive-foreground text-[10px] px-1.5 py-0.5 rounded-full">
                    {channel.unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-background">
        {activeChannel ? (
          <>
            <div className="p-4 border-b flex flex-col">
              <div className="font-semibold flex items-center gap-2">
                {activeChannel.type === 'ai_assistant' ? <Bot className="h-5 w-5 text-primary" /> : <Hash className="h-5 w-5 text-muted-foreground" />}
                {activeChannel.name}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{activeChannel.description}</div>
            </div>

            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4"
            >
              {loadingMessages ? (
                <div className="text-center text-muted-foreground py-8">Loading messages...</div>
              ) : messages?.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">No messages yet. Start the conversation!</div>
              ) : (
                messages?.map((msg) => {
                  const isAdmin = msg.senderRole === 'admin';
                  const isAi = msg.isAi;
                  
                  return (
                    <div 
                      key={msg.id} 
                      className={`flex gap-3 max-w-[80%] ${isAdmin && !isAi ? "ml-auto flex-row-reverse" : ""}`}
                    >
                      <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center mt-1
                        ${isAi ? 'bg-primary/20 text-primary' : 
                          isAdmin ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground'}
                      `}>
                        {isAi ? <Bot className="h-4 w-4" /> : 
                         isAdmin ? <ShieldAlert className="h-4 w-4" /> : <User className="h-4 w-4" />}
                      </div>
                      
                      <div className={`flex flex-col ${isAdmin && !isAi ? "items-end" : ""}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">{msg.senderName}</span>
                          <span className="text-[10px] text-muted-foreground">
                            {format(new Date(msg.createdAt), "h:mm a")}
                          </span>
                        </div>
                        <div className={`p-3 rounded-2xl text-sm ${
                          isAdmin && !isAi 
                            ? "bg-primary text-primary-foreground rounded-tr-sm" 
                            : isAi 
                              ? "bg-muted border border-border rounded-tl-sm"
                              : "bg-secondary text-secondary-foreground rounded-tl-sm"
                        }`}>
                          {msg.content}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="p-4 bg-card border-t">
              <form onSubmit={handleSend} className="flex gap-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={activeChannel.type === 'ai_assistant' ? "Ask the AI assistant..." : "Type your message..."}
                  className="flex-1"
                  disabled={sendMessageMutation.isPending || aiQueryMutation.isPending}
                />
                <Button 
                  type="submit" 
                  disabled={!message.trim() || sendMessageMutation.isPending || aiQueryMutation.isPending}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send
                </Button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            Select a channel to start chatting
          </div>
        )}
      </div>
    </div>
  );
}
