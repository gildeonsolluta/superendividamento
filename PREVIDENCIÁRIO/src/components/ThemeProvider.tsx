import { useTheme } from "@/hooks/use-theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Inicializa o hook useTheme para garantir que o tema seja aplicado desde o início
  useTheme();

  return <>{children}</>;
}

