import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useResume } from "@/contexts/ResumeContext";
import { FormSection } from "@/components/FormSection";

export function SummaryForm() {
  const { resumeData, updateResumeData } = useResume();

  return (
    <FormSection title="Professional Summary">
      <div>
        <Label htmlFor="summary">Summary</Label>
        <Textarea
          id="summary"
          value={resumeData.summary}
          onChange={(e) => updateResumeData({ summary: e.target.value })}
          placeholder="Write a brief professional summary..."
          rows={5}
          className="resize-none"
        />
      </div>
    </FormSection>
  );
}
