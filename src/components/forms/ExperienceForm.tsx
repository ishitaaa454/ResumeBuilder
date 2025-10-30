import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useResume } from "@/contexts/ResumeContext";
import { FormSection } from "@/components/FormSection";
import { Experience } from "@/types/resume";

export function ExperienceForm() {
  const { resumeData, updateResumeData } = useResume();
  const { experience } = resumeData;

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    };
    updateResumeData({ experience: [...experience, newExp] });
  };

  const removeExperience = (id: string) => {
    updateResumeData({
      experience: experience.filter((exp) => exp.id !== id),
    });
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    updateResumeData({
      experience: experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    });
  };

  return (
    <FormSection title="Work Experience">
      <div className="space-y-6">
        {experience.map((exp) => (
          <div key={exp.id} className="p-4 border rounded-lg space-y-4 relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2"
              onClick={() => removeExperience(exp.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Company</Label>
                <Input
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                  placeholder="Company Name"
                />
              </div>
              <div>
                <Label>Position</Label>
                <Input
                  value={exp.position}
                  onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                  placeholder="Job Title"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Start Date</Label>
                <Input
                  type="month"
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                />
              </div>
              <div>
                <Label>End Date</Label>
                <Input
                  type="month"
                  value={exp.endDate}
                  onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                  disabled={exp.current}
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id={`current-${exp.id}`}
                checked={exp.current}
                onCheckedChange={(checked) =>
                  updateExperience(exp.id, "current", checked)
                }
              />
              <Label htmlFor={`current-${exp.id}`} className="cursor-pointer">
                Currently working here
              </Label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Team Size (optional)</Label>
                <Input
                  value={exp.teamSize}
                  onChange={(e) => updateExperience(exp.id, "teamSize", e.target.value)}
                  placeholder="e.g., 5-10 people, Solo"
                />
              </div>
              <div>
                <Label>Key Metrics (optional)</Label>
                <Input
                  value={exp.metrics}
                  onChange={(e) => updateExperience(exp.id, "metrics", e.target.value)}
                  placeholder="e.g., Increased sales by 25%"
                />
              </div>
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={exp.description}
                onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                placeholder="Describe your responsibilities and achievements..."
                rows={4}
              />
            </div>
          </div>
        ))}

        <Button onClick={addExperience} variant="outline" className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Add Experience
        </Button>
      </div>
    </FormSection>
  );
}
