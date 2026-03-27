import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, ChevronRight } from 'lucide-react';
import type { SchoolClass } from '../backend';

interface ClassSelectorProps {
  classes: SchoolClass[];
  isLoading: boolean;
  onSelectClass: (className: string) => void;
}

export default function ClassSelector({ classes, isLoading, onSelectClass }: ClassSelectorProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-24 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (classes.length === 0) {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="p-8 text-center">
          <GraduationCap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">अभी तक कोई कक्षा उपलब्ध नहीं है</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {classes.map((className) => (
        <Card
          key={className}
          className="group hover:shadow-lg transition-all duration-200 cursor-pointer border-2 hover:border-primary/50"
          onClick={() => onSelectClass(className)}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-1">{className}</h3>
            <p className="text-sm text-muted-foreground">संदेश देखें</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
