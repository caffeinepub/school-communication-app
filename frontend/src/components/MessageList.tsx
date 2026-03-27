import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, AlertCircle, MessageSquare, Calendar } from 'lucide-react';
import type { Message } from '../backend';
import { MessageType } from '../backend';

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
  selectedClass: string;
  onBack: () => void;
}

export default function MessageList({ messages, isLoading, selectedClass, onBack }: MessageListProps) {
  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1_000_000);
    return date.toLocaleDateString('hi-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <Button onClick={onBack} variant="outline" size="sm" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          कक्षाओं पर वापस जाएं
        </Button>
        <div>
          <h2 className="text-2xl font-bold text-foreground">{selectedClass}</h2>
          <p className="text-sm text-muted-foreground">
            {messages.length} {messages.length === 1 ? 'संदेश' : 'संदेश'}
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-6 bg-muted rounded w-3/4" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded" />
                  <div className="h-4 bg-muted rounded w-5/6" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : messages.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">अभी तक कोई संदेश नहीं</h3>
            <p className="text-muted-foreground">
              इस समय इस कक्षा के लिए कोई संदेश नहीं है
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <Card
              key={message.id.toString()}
              className={
                message.messageType === MessageType.important
                  ? 'border-l-4 border-l-amber-500 shadow-md'
                  : ''
              }
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <CardTitle className="text-xl">{message.title}</CardTitle>
                  {message.messageType === MessageType.important && (
                    <Badge variant="destructive" className="gap-1 shrink-0">
                      <AlertCircle className="h-3 w-3" />
                      महत्वपूर्ण
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-foreground whitespace-pre-wrap">{message.content}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2 border-t">
                  <Calendar className="h-4 w-4" />
                  {formatDate(message.timestamp)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
