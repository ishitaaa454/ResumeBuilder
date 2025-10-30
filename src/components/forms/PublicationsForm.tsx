import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useResume } from "@/contexts/ResumeContext";
import { FormSection } from "@/components/FormSection";
import { Publication } from "@/types/resume";

export function PublicationsForm() {
  const { resumeData, updateResumeData } = useResume();
  const { publications } = resumeData;

  const addPublication = () => {
    const newPub: Publication = {
      id: Date.now().toString(),
      title: "",
      publisher: "",
      date: "",
      url: "",
      description: "",
    };
    updateResumeData({ publications: [...publications, newPub] });
  };

  const removePublication = (id: string) => {
    updateResumeData({
      publications: publications.filter((pub) => pub.id !== id),
    });
  };

  const updatePublication = (id: string, field: keyof Publication, value: any) => {
    updateResumeData({
      publications: publications.map((pub) =>
        pub.id === id ? { ...pub, [field]: value } : pub
      ),
    });
  };

  return (
    <FormSection title="Publications">
      <div className="space-y-6">
        {publications.map((pub) => (
          <div key={pub.id} className="border-b pb-4 last:border-0">
            <div className="space-y-4">
              <div>
                <Label>Title</Label>
                <Input
                  value={pub.title}
                  onChange={(e) => updatePublication(pub.id, "title", e.target.value)}
                  placeholder="e.g., A Study on Machine Learning"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Publisher</Label>
                  <Input
                    value={pub.publisher}
                    onChange={(e) => updatePublication(pub.id, "publisher", e.target.value)}
                    placeholder="e.g., IEEE, Medium"
                  />
                </div>
                <div>
                  <Label>Date (YYYY-MM)</Label>
                  <Input
                    type="month"
                    value={pub.date}
                    onChange={(e) => updatePublication(pub.id, "date", e.target.value)}
                  />
                </div>
              </div>
              <div>
                <Label>URL (optional)</Label>
                <Input
                  value={pub.url}
                  onChange={(e) => updatePublication(pub.id, "url", e.target.value)}
                  placeholder="https://..."
                />
              </div>
              <div>
                <Label>Description (optional)</Label>
                <Textarea
                  value={pub.description}
                  onChange={(e) => updatePublication(pub.id, "description", e.target.value)}
                  placeholder="Brief description of the publication"
                  rows={2}
                />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removePublication(pub.id)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Remove
              </Button>
            </div>
          </div>
        ))}

        <Button onClick={addPublication} variant="outline" className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Add Publication
        </Button>
      </div>
    </FormSection>
  );
}
