import { useState } from 'react';
import { useGetAllClasses, usePostMessage } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Send } from 'lucide-react';
import type { NewMessage } from '../backend';
import { MessageType } from '../backend';

export default function PostMessageForm() {
  const { data: classes = [] } = useGetAllClasses();
  const postMessage = usePostMessage();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [isImportant, setIsImportant] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim() || !selectedClass) {
      return;
    }

    const newMessage: NewMessage = {
      title: title.trim(),
      content: content.trim(),
      schoolClass: selectedClass,
      messageType: isImportant ? MessageType.important : MessageType.regular,
    };

    await postMessage.mutateAsync(newMessage);

    // Reset form
    setTitle('');
    setContent('');
    setSelectedClass('');
    setIsImportant(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>नया संदेश पोस्ट करें</CardTitle>
        <CardDescription>
          अभिभावकों के साथ महत्वपूर्ण अपडेट और संदेश साझा करें
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="class">कक्षा</Label>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger id="class">
                <SelectValue placeholder="एक कक्षा चुनें" />
              </SelectTrigger>
              <SelectContent>
                {classes.map((className) => (
                  <SelectItem key={className} value={className}>
                    {className}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">शीर्षक</Label>
            <Input
              id="title"
              placeholder="संदेश शीर्षक दर्ज करें"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">संदेश सामग्री</Label>
            <Textarea
              id="content"
              placeholder="अपना संदेश यहां दर्ज करें..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
              required
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border bg-muted/50">
            <div className="space-y-0.5">
              <Label htmlFor="important" className="text-base">
                महत्वपूर्ण के रूप में चिह्नित करें
              </Label>
              <p className="text-sm text-muted-foreground">
                महत्वपूर्ण संदेश अभिभावकों के लिए हाइलाइट किए जाते हैं
              </p>
            </div>
            <Switch
              id="important"
              checked={isImportant}
              onCheckedChange={setIsImportant}
            />
          </div>

          <Button
            type="submit"
            className="w-full gap-2"
            disabled={postMessage.isPending || !title.trim() || !content.trim() || !selectedClass}
          >
            {postMessage.isPending ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                पोस्ट हो रहा है...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                संदेश पोस्ट करें
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
