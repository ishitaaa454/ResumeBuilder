import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useResume } from "@/contexts/ResumeContext";
import { FormSection } from "@/components/FormSection";
import { Award } from "@/types/resume";

export function AwardsForm() {
  const { resumeData, updateResumeData } = useResume();
  const { awards } = resumeData;

  const addAward = () => {
    const newAward: Award = {
      id: Date.now().toString(),
      title: "",
      issuer: "",
      date: "",
      description: "",
    };
    updateResumeData({ awards: [...awards, newAward] });
  };

  const removeAward = (id: string) => {
    updateResumeData({
      awards: awards.filter((award) => award.id !== id),
    });
  };

  const updateAward = (id: string, field: keyof Award, value: any) => {
    updateResumeData({
      awards: awards.map((award) =>
        award.id === id ? { ...award, [field]: value } : award
      ),
    });
  };

  return (
    <FormSection title="Awards & Honors">
      <div className="space-y-6">
        {awards.map((award) => (
          <div key={award.id} className="border-b pb-4 last:border-0">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Award Title</Label>
                  <Input
                    value={award.title}
                    onChange={(e) => updateAward(award.id, "title", e.target.value)}
                    placeholder="e.g., Employee of the Year"
                  />
                </div>
                <div>
                  <Label>Issuer</Label>
                  <Input
                    value={award.issuer}
                    onChange={(e) => updateAward(award.id, "issuer", e.target.value)}
                    placeholder="e.g., Company Name"
                  />
                </div>
              </div>
              <div>
                <Label>Date (YYYY-MM)</Label>
                <Input
                  type="month"
                  value={award.date}
                  onChange={(e) => updateAward(award.id, "date", e.target.value)}
                />
              </div>
              <div>
                <Label>Description (optional)</Label>
                <Textarea
                  value={award.description}
                  onChange={(e) => updateAward(award.id, "description", e.target.value)}
                  placeholder="Brief description of the award"
                  rows={2}
                />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeAward(award.id)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Remove
              </Button>
            </div>
          </div>
        ))}

        <Button onClick={addAward} variant="outline" className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Add Award
        </Button>
      </div>
    </FormSection>
  );
}
