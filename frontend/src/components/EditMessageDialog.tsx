import { useState } from 'react';
import { useGetAllClasses, useEditMessage } from '../hooks/useQueries';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Save } from 'lucide-react';
import type { Message, NewMessage } from '../backend';
import { MessageType } from '../backend';

interface EditMessageDialogProps {
  message: Message;
  onClose: () => void;
}

export default function EditMessageDialog({ message, onClose }: EditMessageDialogProps) {
  const { data: classes = [] } = useGetAllClasses();
  const editMessage = useEditMessage();

  const [title, setTitle] = useState(message.title);
  const [content, setContent] = useState(message.content);
  const [selectedClass, setSelectedClass] = useState(message.schoolClass);
  const [isImportant, setIsImportant] = useState(message.messageType === MessageType.important);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim() || !selectedClass) {
      return;
    }

    const updatedMessage: NewMessage = {
      title: title.trim(),
      content: content.trim(),
      schoolClass: selectedClass,
      messageType: isImportant ? MessageType.important : MessageType.regular,
    };

    await editMessage.mutateAsync({
      messageId: message.id,
      updatedMsg: updatedMessage,
    });

    onClose();
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>संदेश संपादित करें</DialogTitle>
          <DialogDescription>
            नीचे संदेश विवरण अपडेट करें
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="edit-class">कक्षा</Label>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger id="edit-class">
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
            <Label htmlFor="edit-title">शीर्षक</Label>
            <Input
              id="edit-title"
              placeholder="संदेश शीर्षक दर्ज करें"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-content">संदेश सामग्री</Label>
            <Textarea
              id="edit-content"
              placeholder="अपना संदेश यहां दर्ज करें..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
              required
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border bg-muted/50">
            <div className="space-y-0.5">
              <Label htmlFor="edit-important" className="text-base">
                महत्वपूर्ण के रूप में चिह्नित करें
              </Label>
              <p className="text-sm text-muted-foreground">
                महत्वपूर्ण संदेश अभिभावकों के लिए हाइलाइट किए जाते हैं
              </p>
            </div>
            <Switch
              id="edit-important"
              checked={isImportant}
              onCheckedChange={setIsImportant}
            />
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={onClose}>
              रद्द करें
            </Button>
            <Button
              type="submit"
              className="gap-2"
              disabled={editMessage.isPending || !title.trim() || !content.trim() || !selectedClass}
            >
              {editMessage.isPending ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  सहेजा जा रहा है...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  परिवर्तन सहेजें
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
