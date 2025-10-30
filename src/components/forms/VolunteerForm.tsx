import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useResume } from "@/contexts/ResumeContext";
import { FormSection } from "@/components/FormSection";
import { Volunteer } from "@/types/resume";

export function VolunteerForm() {
  const { resumeData, updateResumeData } = useResume();
  const { volunteer } = resumeData;

  const addVolunteer = () => {
    const newVol: Volunteer = {
      id: Date.now().toString(),
      organization: "",
      role: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    };
    updateResumeData({ volunteer: [...volunteer, newVol] });
  };

  const removeVolunteer = (id: string) => {
    updateResumeData({
      volunteer: volunteer.filter((vol) => vol.id !== id),
    });
  };

  const updateVolunteer = (id: string, field: keyof Volunteer, value: any) => {
    updateResumeData({
      volunteer: volunteer.map((vol) =>
        vol.id === id ? { ...vol, [field]: value } : vol
      ),
    });
  };

  return (
    <FormSection title="Volunteer Experience">
      <div className="space-y-6">
        {volunteer.map((vol) => (
          <div key={vol.id} className="border-b pb-4 last:border-0">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Organization</Label>
                  <Input
                    value={vol.organization}
                    onChange={(e) => updateVolunteer(vol.id, "organization", e.target.value)}
                    placeholder="e.g., Red Cross"
                  />
                </div>
                <div>
                  <Label>Role</Label>
                  <Input
                    value={vol.role}
                    onChange={(e) => updateVolunteer(vol.id, "role", e.target.value)}
                    placeholder="e.g., Volunteer Coordinator"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Start Date (YYYY-MM)</Label>
                  <Input
                    type="month"
                    value={vol.startDate}
                    onChange={(e) => updateVolunteer(vol.id, "startDate", e.target.value)}
                  />
                </div>
                <div>
                  <Label>End Date (YYYY-MM)</Label>
                  <Input
                    type="month"
                    value={vol.endDate}
                    onChange={(e) => updateVolunteer(vol.id, "endDate", e.target.value)}
                    disabled={vol.current}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id={`current-${vol.id}`}
                  checked={vol.current}
                  onCheckedChange={(checked) =>
                    updateVolunteer(vol.id, "current", checked)
                  }
                />
                <Label htmlFor={`current-${vol.id}`}>Currently volunteering</Label>
              </div>
              <div>
                <Label>Description (optional)</Label>
                <Textarea
                  value={vol.description}
                  onChange={(e) => updateVolunteer(vol.id, "description", e.target.value)}
                  placeholder="Describe your volunteer activities"
                  rows={3}
                />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeVolunteer(vol.id)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Remove
              </Button>
            </div>
          </div>
        ))}

        <Button onClick={addVolunteer} variant="outline" className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Add Volunteer Experience
        </Button>
      </div>
    </FormSection>
  );
}
