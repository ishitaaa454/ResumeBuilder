import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useResume } from "@/contexts/ResumeContext";
import { FormSection } from "@/components/FormSection";
import { SkillCategory, Skill } from "@/types/resume";

export function SkillsForm() {
  const { resumeData, updateResumeData } = useResume();
  const { skills } = resumeData;

  const addCategory = () => {
    const newCategory: SkillCategory = {
      id: Date.now().toString(),
      category: "",
      skills: [],
    };
    updateResumeData({ skills: [...skills, newCategory] });
  };

  const removeCategory = (id: string) => {
    updateResumeData({
      skills: skills.filter((cat) => cat.id !== id),
    });
  };

  const updateCategory = (id: string, field: keyof SkillCategory, value: any) => {
    updateResumeData({
      skills: skills.map((cat) =>
        cat.id === id ? { ...cat, [field]: value } : cat
      ),
    });
  };

  const addSkill = (categoryId: string) => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: "",
      level: 3,
    };
    updateResumeData({
      skills: skills.map((cat) =>
        cat.id === categoryId
          ? { ...cat, skills: [...cat.skills, newSkill] }
          : cat
      ),
    });
  };

  const removeSkill = (categoryId: string, skillId: string) => {
    updateResumeData({
      skills: skills.map((cat) =>
        cat.id === categoryId
          ? { ...cat, skills: cat.skills.filter((s) => s.id !== skillId) }
          : cat
      ),
    });
  };

  const updateSkill = (categoryId: string, skillId: string, field: keyof Skill, value: any) => {
    updateResumeData({
      skills: skills.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              skills: cat.skills.map((s) =>
                s.id === skillId ? { ...s, [field]: value } : s
              ),
            }
          : cat
      ),
    });
  };

  return (
    <FormSection title="Skills">
      <div className="space-y-6">
        {skills.map((category) => (
          <div key={category.id} className="border rounded-lg p-4">
            <div className="space-y-4">
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <Label>Category Name</Label>
                  <Input
                    value={category.category}
                    onChange={(e) => updateCategory(category.id, "category", e.target.value)}
                    placeholder="e.g., Programming Languages, Soft Skills"
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeCategory(category.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-3 pl-4">
                {category.skills.map((skill) => (
                  <div key={skill.id} className="space-y-2">
                    <div className="flex gap-4 items-end">
                      <div className="flex-1">
                        <Label>Skill Name</Label>
                        <Input
                          value={skill.name}
                          onChange={(e) =>
                            updateSkill(category.id, skill.id, "name", e.target.value)
                          }
                          placeholder="e.g., JavaScript, Leadership"
                        />
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeSkill(category.id, skill.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div>
                      <Label>Level: {skill.level}/5</Label>
                      <Slider
                        value={[skill.level]}
                        onValueChange={(value) =>
                          updateSkill(category.id, skill.id, "level", value[0])
                        }
                        min={1}
                        max={5}
                        step={1}
                        className="mt-2"
                      />
                    </div>
                  </div>
                ))}

                <Button
                  onClick={() => addSkill(category.id)}
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Skill to {category.category || "Category"}
                </Button>
              </div>
            </div>
          </div>
        ))}

        <Button onClick={addCategory} variant="outline" className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Add Skill Category
        </Button>
      </div>
    </FormSection>
  );
}
