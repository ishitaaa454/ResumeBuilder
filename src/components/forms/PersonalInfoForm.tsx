import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResume } from "@/contexts/ResumeContext";
import { FormSection } from "@/components/FormSection";

export function PersonalInfoForm() {
  const { resumeData, updateResumeData } = useResume();
  const { personalInfo } = resumeData;

  const handleChange = (field: string, value: string) => {
    updateResumeData({
      personalInfo: { ...personalInfo, [field]: value },
    });
  };

  return (
    <FormSection title="Personal Information">
      <div className="space-y-4">
        <div>
          <Label htmlFor="photo">Photo URL</Label>
          <Input
            id="photo"
            value={personalInfo.photo}
            onChange={(e) => handleChange("photo", e.target.value)}
            placeholder="https://... or data:image/..."
          />
        </div>
        <div>
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            value={personalInfo.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            placeholder="John Doe"
          />
        </div>
        <div>
          <Label htmlFor="tagline">Tagline</Label>
          <Input
            id="tagline"
            value={personalInfo.tagline}
            onChange={(e) => handleChange("tagline", e.target.value)}
            placeholder="Senior Software Engineer | Full-Stack Developer"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={personalInfo.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="john@example.com"
            />
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={personalInfo.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="+1 (555) 123-4567"
            />
          </div>
        </div>
        <div>
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={personalInfo.location}
            onChange={(e) => handleChange("location", e.target.value)}
            placeholder="San Francisco, CA"
          />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              value={personalInfo.website}
              onChange={(e) => handleChange("website", e.target.value)}
              placeholder="johndoe.com"
            />
          </div>
          <div>
            <Label htmlFor="linkedin">LinkedIn</Label>
            <Input
              id="linkedin"
              value={personalInfo.linkedin}
              onChange={(e) => handleChange("linkedin", e.target.value)}
              placeholder="linkedin.com/in/johndoe"
            />
          </div>
          <div>
            <Label htmlFor="github">GitHub</Label>
            <Input
              id="github"
              value={personalInfo.github}
              onChange={(e) => handleChange("github", e.target.value)}
              placeholder="github.com/johndoe"
            />
          </div>
        </div>
      </div>
    </FormSection>
  );
}
