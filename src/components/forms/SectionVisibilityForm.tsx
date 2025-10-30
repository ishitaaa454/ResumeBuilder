import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useResume } from "@/contexts/ResumeContext";
import { FormSection } from "@/components/FormSection";
import { SectionVisibility } from "@/types/resume";

export function SectionVisibilityForm() {
  const { resumeData, updateResumeData } = useResume();
  const { sectionVisibility } = resumeData;

  const toggleSection = (section: keyof SectionVisibility) => {
    updateResumeData({
      sectionVisibility: {
        ...sectionVisibility,
        [section]: !sectionVisibility[section],
      },
    });
  };

  const sections: { key: keyof SectionVisibility; label: string }[] = [
    { key: "photo", label: "Photo" },
    { key: "tagline", label: "Tagline" },
    { key: "summary", label: "Professional Summary" },
    { key: "experience", label: "Work Experience" },
    { key: "education", label: "Education" },
    { key: "skills", label: "Skills" },
    { key: "languages", label: "Languages" },
    { key: "certifications", label: "Certifications" },
    { key: "awards", label: "Awards & Honors" },
    { key: "volunteer", label: "Volunteer Experience" },
    { key: "publications", label: "Publications" },
    { key: "references", label: "References" },
  ];

  return (
    <FormSection title="Show/Hide Sections">
      <div className="space-y-3">
        {sections.map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between">
            <Label htmlFor={`section-${key}`}>{label}</Label>
            <Switch
              id={`section-${key}`}
              checked={sectionVisibility[key]}
              onCheckedChange={() => toggleSection(key)}
            />
          </div>
        ))}
      </div>
    </FormSection>
  );
}
