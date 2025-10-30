import { PersonalInfoForm } from "./forms/PersonalInfoForm";
import { SummaryForm } from "./forms/SummaryForm";
import { ExperienceForm } from "./forms/ExperienceForm";
import { EducationForm } from "./forms/EducationForm";
import { SkillsForm } from "./forms/SkillsForm";
import { LanguagesForm } from "./forms/LanguagesForm";
import { CertificationsForm } from "./forms/CertificationsForm";
import { AwardsForm } from "./forms/AwardsForm";
import { VolunteerForm } from "./forms/VolunteerForm";
import { PublicationsForm } from "./forms/PublicationsForm";
import { ReferencesForm } from "./forms/ReferencesForm";
import { DesignSettingsForm } from "./forms/DesignSettingsForm";
import { SectionVisibilityForm } from "./forms/SectionVisibilityForm";

export function ResumeForm() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="p-6">
        <SectionVisibilityForm />
        <DesignSettingsForm />
        <PersonalInfoForm />
        <SummaryForm />
        <ExperienceForm />
        <EducationForm />
        <SkillsForm />
        <LanguagesForm />
        <CertificationsForm />
        <AwardsForm />
        <VolunteerForm />
        <PublicationsForm />
        <ReferencesForm />
      </div>
    </div>
  );
}
