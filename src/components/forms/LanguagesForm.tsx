import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useResume } from "@/contexts/ResumeContext";
import { FormSection } from "@/components/FormSection";
import { Language } from "@/types/resume";

export function LanguagesForm() {
  const { resumeData, updateResumeData } = useResume();
  const { languages } = resumeData;

  const addLanguage = () => {
    const newLanguage: Language = {
      id: Date.now().toString(),
      name: "",
      proficiency: "conversational",
    };
    updateResumeData({ languages: [...languages, newLanguage] });
  };

  const removeLanguage = (id: string) => {
    updateResumeData({
      languages: languages.filter((lang) => lang.id !== id),
    });
  };

  const updateLanguage = (id: string, field: keyof Language, value: any) => {
    updateResumeData({
      languages: languages.map((lang) =>
        lang.id === id ? { ...lang, [field]: value } : lang
      ),
    });
  };

  return (
    <FormSection title="Languages">
      <div className="space-y-4">
        {languages.map((lang) => (
          <div key={lang.id} className="flex gap-4 items-end">
            <div className="flex-1">
              <Label>Language</Label>
              <Input
                value={lang.name}
                onChange={(e) => updateLanguage(lang.id, "name", e.target.value)}
                placeholder="e.g., Spanish, Mandarin"
              />
            </div>
            <div className="w-40">
              <Label>Proficiency</Label>
              <Select
                value={lang.proficiency}
                onValueChange={(value) => updateLanguage(lang.id, "proficiency", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="conversational">Conversational</SelectItem>
                  <SelectItem value="fluent">Fluent</SelectItem>
                  <SelectItem value="native">Native</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeLanguage(lang.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}

        <Button onClick={addLanguage} variant="outline" className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Add Language
        </Button>
      </div>
    </FormSection>
  );
}
