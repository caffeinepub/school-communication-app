export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 via-indigo-100/50 to-purple-100/50 dark:from-blue-950/30 dark:via-indigo-950/30 dark:to-purple-950/30" />
      <div className="container mx-auto px-4 py-16 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <img
              src="/assets/generated/school-hero.dim_800x400.png"
              alt="स्कूल संचार"
              className="rounded-2xl shadow-2xl max-w-full h-auto"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            दयानंद हाई स्कूल में आपका स्वागत है
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            अपने बच्चे की कक्षा की गतिविधियों, महत्वपूर्ण सूचनाओं और स्कूल की घोषणाओं से अपडेट रहें
          </p>
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-3">
                <img
                  src="/assets/generated/announcement-icon-transparent.dim_64x64.png"
                  alt="घोषणाएं"
                  className="h-10 w-10"
                />
              </div>
              <h3 className="font-semibold text-foreground">महत्वपूर्ण सूचनाएं</h3>
              <p className="text-sm text-muted-foreground">अपडेट न चूकें</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mb-3">
                <img
                  src="/assets/generated/message-icon-transparent.dim_64x64.png"
                  alt="संदेश"
                  className="h-10 w-10"
                />
              </div>
              <h3 className="font-semibold text-foreground">कक्षा संदेश</h3>
              <p className="text-sm text-muted-foreground">सूचित रहें</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-3">
                <img
                  src="/assets/generated/parent-child.dim_200x200.png"
                  alt="अभिभावक बच्चा"
                  className="h-10 w-10"
                />
              </div>
              <h3 className="font-semibold text-foreground">आसान पहुंच</h3>
              <p className="text-sm text-muted-foreground">लॉगिन की आवश्यकता नहीं</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
