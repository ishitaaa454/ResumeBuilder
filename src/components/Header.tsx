import { Moon, Sun, RotateCcw, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useResume } from "@/contexts/ResumeContext";
import { exportToPDF } from "@/lib/pdfExport";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeColor } from "@/types/resume";

const themeColors: { value: ThemeColor; label: string }[] = [
  { value: "slate", label: "Slate" },
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
  { value: "purple", label: "Purple" },
  { value: "orange", label: "Orange" },
];

export function Header() {
  const { isDarkMode, toggleDarkMode, themeColor, setThemeColor, resetResumeData, resumeData } = useResume();

  const handleExport = () => {
    exportToPDF(resumeData);
  };

  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Resume Builder
        </h1>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Theme
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-popover">
              {themeColors.map((color) => (
                <DropdownMenuItem
                  key={color.value}
                  onClick={() => setThemeColor(color.value)}
                  className={themeColor === color.value ? "bg-accent/20" : ""}
                >
                  {color.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="outline" size="icon" onClick={toggleDarkMode}>
            {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <Button variant="outline" size="icon" onClick={resetResumeData}>
            <RotateCcw className="h-4 w-4" />
          </Button>

          <Button onClick={handleExport} size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>
    </header>
  );
}
