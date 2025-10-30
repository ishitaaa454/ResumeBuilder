import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResume } from "@/contexts/ResumeContext";
import { FormSection } from "@/components/FormSection";
import { Certification } from "@/types/resume";

export function CertificationsForm() {
  const { resumeData, updateResumeData } = useResume();
  const { certifications } = resumeData;

  const addCertification = () => {
    const newCert: Certification = {
      id: Date.now().toString(),
      name: "",
      issuer: "",
      date: "",
      url: "",
    };
    updateResumeData({ certifications: [...certifications, newCert] });
  };

  const removeCertification = (id: string) => {
    updateResumeData({
      certifications: certifications.filter((cert) => cert.id !== id),
    });
  };

  const updateCertification = (id: string, field: keyof Certification, value: any) => {
    updateResumeData({
      certifications: certifications.map((cert) =>
        cert.id === id ? { ...cert, [field]: value } : cert
      ),
    });
  };

  return (
    <FormSection title="Certifications">
      <div className="space-y-6">
        {certifications.map((cert) => (
          <div key={cert.id} className="border-b pb-4 last:border-0">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Certification Name</Label>
                  <Input
                    value={cert.name}
                    onChange={(e) => updateCertification(cert.id, "name", e.target.value)}
                    placeholder="e.g., AWS Certified Solutions Architect"
                  />
                </div>
                <div>
                  <Label>Issuer</Label>
                  <Input
                    value={cert.issuer}
                    onChange={(e) => updateCertification(cert.id, "issuer", e.target.value)}
                    placeholder="e.g., Amazon Web Services"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Date (YYYY-MM)</Label>
                  <Input
                    type="month"
                    value={cert.date}
                    onChange={(e) => updateCertification(cert.id, "date", e.target.value)}
                  />
                </div>
                <div>
                  <Label>URL (optional)</Label>
                  <Input
                    value={cert.url}
                    onChange={(e) => updateCertification(cert.id, "url", e.target.value)}
                    placeholder="https://..."
                  />
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeCertification(cert.id)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Remove
              </Button>
            </div>
          </div>
        ))}

        <Button onClick={addCertification} variant="outline" className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Add Certification
        </Button>
      </div>
    </FormSection>
  );
}
