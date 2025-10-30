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

export function DesignSettingsForm() {
  const { resumeData, updateResumeData } = useResume();
  const { designSettings } = resumeData;

  const updateDesignSetting = (field: keyof typeof designSettings, value: string) => {
    updateResumeData({
      designSettings: { ...designSettings, [field]: value },
    });
  };

  return (
    <FormSection title="Design Settings">
      <div className="space-y-4">
        <div>
          <Label>Accent Color</Label>
          <div className="flex gap-2">
            <Input
              type="color"
              value={designSettings.accentColor}
              onChange={(e) => updateDesignSetting("accentColor", e.target.value)}
              className="w-20 h-10"
            />
            <Input
              value={designSettings.accentColor}
              onChange={(e) => updateDesignSetting("accentColor", e.target.value)}
              placeholder="hsl(182 78% 45%)"
            />
          </div>
        </div>
        <div>
          <Label>Font Family</Label>
          <Select
            value={designSettings.font}
            onValueChange={(value) => updateDesignSetting("font", value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Inter">Inter (Default)</SelectItem>
              <SelectItem value="Roboto">Roboto</SelectItem>
              <SelectItem value="Open Sans">Open Sans</SelectItem>
              <SelectItem value="Lato">Lato</SelectItem>
              <SelectItem value="Merriweather">Merriweather</SelectItem>
              <SelectItem value="Playfair Display">Playfair Display</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Logo URL (optional)</Label>
          <Input
            value={designSettings.logo}
            onChange={(e) => updateDesignSetting("logo", e.target.value)}
            placeholder="https://... or data:image/..."
          />
        </div>
      </div>
    </FormSection>
  );
}
