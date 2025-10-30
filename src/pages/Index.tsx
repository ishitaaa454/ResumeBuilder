import { useState } from "react";
import { Header } from "@/components/Header";
import { ResumeForm } from "@/components/ResumeForm";
import { ResumePreview } from "@/components/ResumePreview";
import { ResumeProvider } from "@/contexts/ResumeContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  const [mobileTab, setMobileTab] = useState("form");

  return (
    <ResumeProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        {/* Desktop: Two-pane layout */}
        <div className="hidden lg:flex flex-1 overflow-hidden">
          <div className="w-1/2 border-r">
            <ResumeForm />
          </div>
          <div className="w-1/2">
            <ResumePreview />
          </div>
        </div>

        {/* Mobile: Tabs */}
        <div className="lg:hidden flex-1 overflow-hidden">
          <Tabs value={mobileTab} onValueChange={setMobileTab} className="h-full flex flex-col">
            <TabsList className="w-full rounded-none border-b">
              <TabsTrigger value="form" className="flex-1">Form</TabsTrigger>
              <TabsTrigger value="preview" className="flex-1">Preview</TabsTrigger>
            </TabsList>
            <TabsContent value="form" className="flex-1 m-0 overflow-hidden">
              <ResumeForm />
            </TabsContent>
            <TabsContent value="preview" className="flex-1 m-0 overflow-hidden">
              <ResumePreview />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ResumeProvider>
  );
};

export default Index;
