import { useResume } from "@/contexts/ResumeContext";
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from "lucide-react";
import { format } from "date-fns";

export function ResumePreview() {
  const { resumeData } = useResume();
  const { 
    personalInfo, 
    summary, 
    experience, 
    education, 
    skills, 
    languages,
    certifications,
    awards,
    volunteer,
    publications,
    references,
    designSettings,
    sectionVisibility
  } = resumeData;

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    try {
      return format(new Date(dateString + "-01"), "MMM yyyy");
    } catch {
      return dateString;
    }
  };

  const fontFamily = designSettings.font === "Inter" 
    ? "Inter, sans-serif" 
    : designSettings.font;

  return (
    <div className="h-full overflow-y-auto bg-preview-bg">
      <div 
        className="max-w-3xl mx-auto p-8 text-preview-text" 
        style={{ 
          fontFamily,
          '--accent': designSettings.accentColor 
        } as React.CSSProperties}
      >
        {/* Header */}
        <div className="mb-8">
          <div className="flex gap-6 items-start">
            {sectionVisibility.photo && personalInfo.photo && (
              <img 
                src={personalInfo.photo} 
                alt={personalInfo.fullName}
                className="w-24 h-24 rounded-full object-cover"
              />
            )}
            <div className="flex-1">
              {designSettings.logo && (
                <img 
                  src={designSettings.logo} 
                  alt="Logo" 
                  className="h-12 mb-2"
                />
              )}
              {personalInfo.fullName && (
                <h1 className="text-4xl font-bold mb-2">{personalInfo.fullName}</h1>
              )}
              {sectionVisibility.tagline && personalInfo.tagline && (
                <p className="text-lg mb-4" style={{ color: designSettings.accentColor }}>
                  {personalInfo.tagline}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {personalInfo.email && (
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                {personalInfo.email}
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                {personalInfo.phone}
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {personalInfo.location}
              </div>
            )}
          </div>
          
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm mt-2">
            {personalInfo.website && (
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                {personalInfo.website}
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center gap-2">
                <Linkedin className="h-4 w-4" />
                {personalInfo.linkedin}
              </div>
            )}
            {personalInfo.github && (
              <div className="flex items-center gap-2">
                <Github className="h-4 w-4" />
                {personalInfo.github}
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        {sectionVisibility.summary && summary && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: designSettings.accentColor }}>
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed">{summary}</p>
          </div>
        )}

        {/* Experience */}
        {sectionVisibility.experience && experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: designSettings.accentColor }}>
              Work Experience
            </h2>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-semibold">{exp.position}</h3>
                      <p className="font-medium">{exp.company}</p>
                      {(exp.teamSize || exp.metrics) && (
                        <div className="text-sm text-muted-foreground mt-1">
                          {exp.teamSize && <span>Team: {exp.teamSize}</span>}
                          {exp.teamSize && exp.metrics && <span className="mx-2">•</span>}
                          {exp.metrics && <span>{exp.metrics}</span>}
                        </div>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {formatDate(exp.startDate)} -{" "}
                      {exp.current ? "Present" : formatDate(exp.endDate)}
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-sm leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {sectionVisibility.education && education.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: designSettings.accentColor }}>
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold">{edu.school}</h3>
                      <p className="font-medium">
                        {edu.degree} {edu.field && `in ${edu.field}`}
                      </p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {formatDate(edu.startDate)} -{" "}
                      {edu.current ? "Present" : formatDate(edu.endDate)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {sectionVisibility.skills && skills.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: designSettings.accentColor }}>
              Skills
            </h2>
            <div className="space-y-6">
              {skills.map((category) => (
                <div key={category.id}>
                  {category.category && (
                    <h3 className="font-semibold mb-3">{category.category}</h3>
                  )}
                  <div className="space-y-3">
                    {category.skills.map((skill) => (
                      <div key={skill.id}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">
                            {skill.level}/5
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full transition-all"
                            style={{ 
                              width: `${(skill.level / 5) * 100}%`,
                              backgroundColor: designSettings.accentColor
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {sectionVisibility.languages && languages.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: designSettings.accentColor }}>
              Languages
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between">
                  <span className="font-medium">{lang.name}</span>
                  <span className="text-sm text-muted-foreground capitalize">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {sectionVisibility.certifications && certifications.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: designSettings.accentColor }}>
              Certifications
            </h2>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div key={cert.id}>
                  <h3 className="font-semibold">{cert.name}</h3>
                  <p className="text-sm">
                    {cert.issuer} • {formatDate(cert.date)}
                  </p>
                  {cert.url && (
                    <a href={cert.url} className="text-sm" style={{ color: designSettings.accentColor }}>
                      View Certificate
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Awards */}
        {sectionVisibility.awards && awards.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: designSettings.accentColor }}>
              Awards & Honors
            </h2>
            <div className="space-y-4">
              {awards.map((award) => (
                <div key={award.id}>
                  <h3 className="font-semibold">{award.title}</h3>
                  <p className="text-sm">
                    {award.issuer} • {formatDate(award.date)}
                  </p>
                  {award.description && (
                    <p className="text-sm text-muted-foreground mt-1">{award.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Volunteer */}
        {sectionVisibility.volunteer && volunteer.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: designSettings.accentColor }}>
              Volunteer Experience
            </h2>
            <div className="space-y-4">
              {volunteer.map((vol) => (
                <div key={vol.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{vol.role}</h3>
                      <p className="text-sm">{vol.organization}</p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {formatDate(vol.startDate)} - {vol.current ? "Present" : formatDate(vol.endDate)}
                    </div>
                  </div>
                  {vol.description && (
                    <p className="text-sm text-muted-foreground mt-1">{vol.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Publications */}
        {sectionVisibility.publications && publications.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: designSettings.accentColor }}>
              Publications
            </h2>
            <div className="space-y-4">
              {publications.map((pub) => (
                <div key={pub.id}>
                  <h3 className="font-semibold">{pub.title}</h3>
                  <p className="text-sm">
                    {pub.publisher} • {formatDate(pub.date)}
                  </p>
                  {pub.description && (
                    <p className="text-sm text-muted-foreground mt-1">{pub.description}</p>
                  )}
                  {pub.url && (
                    <a href={pub.url} className="text-sm" style={{ color: designSettings.accentColor }}>
                      Read Publication
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* References */}
        {sectionVisibility.references && references.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 pb-2 border-b-2" style={{ borderColor: designSettings.accentColor }}>
              References
            </h2>
            <div className="space-y-4">
              {references.map((ref) => (
                <div key={ref.id}>
                  <h3 className="font-semibold">{ref.name}</h3>
                  <p className="text-sm">{ref.title} at {ref.company}</p>
                  <p className="text-sm text-muted-foreground">
                    {ref.email}
                    {ref.phone && ` • ${ref.phone}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
