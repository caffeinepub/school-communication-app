import { useState } from 'react';
import { useGetAllClasses, useGetMessagesByClass } from '../hooks/useQueries';
import ClassSelector from '../components/ClassSelector';
import MessageList from '../components/MessageList';
import HeroSection from '../components/HeroSection';
import { Button } from '@/components/ui/button';
import { Shield } from 'lucide-react';

interface ParentViewProps {
  onRequestAdminLogin?: () => void;
}

export default function ParentView({ onRequestAdminLogin }: ParentViewProps) {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const { data: classes = [], isLoading: classesLoading } = useGetAllClasses();
  const { data: messages = [], isLoading: messagesLoading } = useGetMessagesByClass(selectedClass);

  return (
    <div className="w-full">
      {!selectedClass ? (
        <>
          <HeroSection />
          <section className="container mx-auto px-4 py-12 max-w-6xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-3">अपने बच्चे की कक्षा चुनें</h2>
              <p className="text-muted-foreground text-lg">
                संदेश और महत्वपूर्ण सूचनाएं देखने के लिए एक कक्षा चुनें
              </p>
            </div>
            <ClassSelector
              classes={classes}
              isLoading={classesLoading}
              onSelectClass={setSelectedClass}
            />
            
            {onRequestAdminLogin && (
              <div className="mt-12 flex justify-center">
                <Button
                  onClick={onRequestAdminLogin}
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-muted-foreground hover:text-foreground"
                >
                  <Shield className="h-4 w-4" />
                  शिक्षक/प्रशासक लॉगिन
                </Button>
              </div>
            )}
          </section>
        </>
      ) : (
        <section className="container mx-auto px-4 py-8 max-w-4xl">
          <MessageList
            messages={messages}
            isLoading={messagesLoading}
            selectedClass={selectedClass}
            onBack={() => setSelectedClass(null)}
          />
        </section>
      )}
    </div>
  );
}
