import { useState, useRef, useEffect } from "react";
import { useListChatChannels, useGetChannelMessages, useSendMessage, useAiQuery } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDistanceToNow } from "date-fns";
import { Send, Bot, Users, Shield, MessageSquare, Kanban } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getGetChannelMessagesQueryKey } from "@workspace/api-client-react";
import KanbanBoard from "@/components/KanbanBoard";

const CHANNEL_CONFIG = {
  all_team: { icon: Users, label: "All Team", color: "text-blue-400" },
  management: { icon: Shield, label: "Management", color: "text-amber-400" },
  ai_assistant: { icon: Bot, label: "AI Assistant", color: "text-primary" },
};

const ROLE_COLORS: Record<string, string> = {
  admin: "bg-amber-900/40 text-amber-300",
  coach: "bg-blue-900/40 text-blue-300",
  manager: "bg-purple-900/40 text-purple-300",
  player: "bg-secondary text-secondary-foreground",
  ai: "bg-primary/20 text-primary",
};

function MessageThread({ channelId, isAI }: { channelId: string; isAI: boolean }) {
  const qc = useQueryClient();
  const { data: messages, isLoading } = useGetChannelMessages(channelId);
  const sendMessage = useSendMessage();
  const aiQuery = useAiQuery();
  const [text, setText] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    const content = text.trim();
    if (!content) return;
    setText("");

    if (isAI) {
      await sendMessage.mutateAsync({
        channelId,
        data: { senderName: "You", senderRole: "player", content },
      });
      await aiQuery.mutateAsync({ data: { question: content } });
      await qc.invalidateQueries({ queryKey: getGetChannelMessagesQueryKey(channelId) });
    } else {
      await sendMessage.mutateAsync({
        channelId,
        data: { senderName: "You", senderRole: "player", content },
      });
      await qc.invalidateQueries({ queryKey: getGetChannelMessagesQueryKey(channelId) });
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 p-4 space-y-3">
        {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages?.map(msg => {
          const isOwn = msg.senderName === "You";
          return (
            <div key={msg.id} className={`flex gap-2.5 ${isOwn ? "flex-row-reverse" : ""}`}>
              <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${msg.isAi ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"}`}>
                {msg.isAi ? <Bot size={14} /> : msg.senderName[0].toUpperCase()}
              </div>
              <div className={`max-w-[75%] ${isOwn ? "items-end" : "items-start"} flex flex-col gap-1`}>
                {!isOwn && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium text-foreground/70">{msg.senderName}</span>
                    <Badge variant="outline" className={`text-xs px-1.5 py-0 ${ROLE_COLORS[msg.senderRole] ?? "bg-secondary"}`}>
                      {msg.senderRole}
                    </Badge>
                  </div>
                )}
                <div className={`px-3 py-2 rounded-2xl text-sm ${
                  isOwn
                    ? "bg-primary/90 text-primary-foreground rounded-tr-sm"
                    : msg.isAi
                    ? "bg-primary/10 text-foreground border border-primary/20 rounded-tl-sm"
                    : "bg-card border border-border/50 rounded-tl-sm"
                }`}>
                  {msg.content}
                </div>
                <span className="text-xs text-muted-foreground/50">
                  {formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true })}
                </span>
              </div>
            </div>
          );
        })}
        {messages?.length === 0 && (
          <div className="text-center py-8 text-muted-foreground text-sm">
            {isAI ? "Ask me anything about the tournament!" : "No messages yet. Start the conversation."}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="p-4 border-t border-border/50">
        {isAI && (
          <p className="text-xs text-muted-foreground mb-2 text-center">
            Ask about scores, teams, players, standings...
          </p>
        )}
        <div className="flex gap-2">
          <Input
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder={isAI ? "Ask the AI assistant..." : "Type a message..."}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && handleSend()}
            className="bg-secondary border-border/50 focus:border-primary/50"
          />
          <Button
            size="icon"
            onClick={handleSend}
            disabled={!text.trim() || sendMessage.isPending || aiQuery.isPending}
            className="flex-shrink-0"
          >
            <Send size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}

type TopTab = "messages" | "kanban";

export default function Chat() {
  const { data: channels, isLoading } = useListChatChannels();
  const [activeChannel, setActiveChannel] = useState("all_team");
  const [topTab, setTopTab] = useState<TopTab>("messages");

  const activeConfig = CHANNEL_CONFIG[activeChannel as keyof typeof CHANNEL_CONFIG];

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">Chat</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Team communication channels</p>
      </div>

      {/* Top-level tabs: Messages / Kanban Board */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTopTab("messages")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors flex-shrink-0 ${
            topTab === "messages"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
        >
          <MessageSquare size={14} />
          Messages
        </button>
        <button
          onClick={() => setTopTab("kanban")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors flex-shrink-0 ${
            topTab === "kanban"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
        >
          <Kanban size={14} />
          Kanban Board
        </button>
      </div>

      {topTab === "messages" ? (
        <>
          {/* Channel tabs */}
          {isLoading ? (
            <div className="flex gap-2 mb-4">
              {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-10 w-28 rounded-full" />)}
            </div>
          ) : (
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              {channels?.map(channel => {
                const cfg = CHANNEL_CONFIG[channel.type as keyof typeof CHANNEL_CONFIG];
                const Icon = cfg?.icon ?? MessageSquare;
                const isActive = activeChannel === channel.id;
                return (
                  <button
                    key={channel.id}
                    onClick={() => setActiveChannel(channel.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors flex-shrink-0 ${
                      isActive
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    <Icon size={14} />
                    {channel.name}
                  </button>
                );
              })}
            </div>
          )}

          {/* Message thread */}
          <Card className="flex-1 overflow-hidden flex flex-col">
            {activeConfig && (
              <div className="px-4 py-2.5 border-b border-border/50 flex items-center gap-2 flex-shrink-0">
                <activeConfig.icon size={14} className={activeConfig.color} />
                <span className="text-sm font-medium">{activeConfig.label}</span>
                {activeChannel === "ai_assistant" && (
                  <Badge variant="outline" className="ml-auto text-xs text-primary border-primary/30 bg-primary/10">
                    AI Powered
                  </Badge>
                )}
              </div>
            )}
            <MessageThread
              channelId={activeChannel}
              isAI={activeChannel === "ai_assistant"}
            />
          </Card>
        </>
      ) : (
        <Card className="flex-1 overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 border-b border-border/50 flex items-center gap-2 flex-shrink-0">
            <Kanban size={14} className="text-primary" />
            <span className="text-sm font-medium">Task Board</span>
            <span className="text-xs text-muted-foreground ml-auto">Track team tasks</span>
          </div>
          <div className="flex-1 overflow-y-auto">
            <KanbanBoard />
          </div>
        </Card>
      )}
    </div>
  );
}
