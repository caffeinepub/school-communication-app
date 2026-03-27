import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, MessageSquare } from 'lucide-react';
import PostMessageForm from '../components/PostMessageForm';
import ManageMessages from '../components/ManageMessages';

export default function AdminView() {
  const [activeTab, setActiveTab] = useState('post');

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">प्रशासक डैशबोर्ड</h1>
        <p className="text-muted-foreground text-lg">
          संदेश पोस्ट करें और स्कूल संचार का प्रबंधन करें
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
          <TabsTrigger value="post" className="flex items-center gap-2">
            <PlusCircle className="h-4 w-4" />
            संदेश पोस्ट करें
          </TabsTrigger>
          <TabsTrigger value="manage" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            संदेश प्रबंधित करें
          </TabsTrigger>
        </TabsList>

        <TabsContent value="post">
          <PostMessageForm />
        </TabsContent>

        <TabsContent value="manage">
          <ManageMessages />
        </TabsContent>
      </Tabs>
    </div>
  );
}
