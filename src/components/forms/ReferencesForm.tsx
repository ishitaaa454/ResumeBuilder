import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResume } from "@/contexts/ResumeContext";
import { FormSection } from "@/components/FormSection";
import { Reference } from "@/types/resume";

export function ReferencesForm() {
  const { resumeData, updateResumeData } = useResume();
  const { references } = resumeData;

  const addReference = () => {
    const newRef: Reference = {
      id: Date.now().toString(),
      name: "",
      title: "",
      company: "",
      email: "",
      phone: "",
    };
    updateResumeData({ references: [...references, newRef] });
  };

  const removeReference = (id: string) => {
    updateResumeData({
      references: references.filter((ref) => ref.id !== id),
    });
  };

  const updateReference = (id: string, field: keyof Reference, value: any) => {
    updateResumeData({
      references: references.map((ref) =>
        ref.id === id ? { ...ref, [field]: value } : ref
      ),
    });
  };

  return (
    <FormSection title="References">
      <div className="space-y-6">
        {references.map((ref) => (
          <div key={ref.id} className="border-b pb-4 last:border-0">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Name</Label>
                  <Input
                    value={ref.name}
                    onChange={(e) => updateReference(ref.id, "name", e.target.value)}
                    placeholder="e.g., John Smith"
                  />
                </div>
                <div>
                  <Label>Title</Label>
                  <Input
                    value={ref.title}
                    onChange={(e) => updateReference(ref.id, "title", e.target.value)}
                    placeholder="e.g., Senior Manager"
                  />
                </div>
              </div>
              <div>
                <Label>Company</Label>
                <Input
                  value={ref.company}
                  onChange={(e) => updateReference(ref.id, "company", e.target.value)}
                  placeholder="e.g., Acme Corp"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={ref.email}
                    onChange={(e) => updateReference(ref.id, "email", e.target.value)}
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <Label>Phone (optional)</Label>
                  <Input
                    value={ref.phone}
                    onChange={(e) => updateReference(ref.id, "phone", e.target.value)}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeReference(ref.id)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Remove
              </Button>
            </div>
          </div>
        ))}

        <Button onClick={addReference} variant="outline" className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Add Reference
        </Button>
      </div>
    </FormSection>
  );
}
