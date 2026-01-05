import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Calculator } from "lucide-react";
import { toast } from "@/hooks/use-toast";

// URL do Google Apps Script Webhook - Configure após criar o script
const GOOGLE_SHEETS_WEBHOOK_URL = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK || "";

export const LeadForm = () => {
  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    email: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    return numbers
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})/, "$1-$2")
      .replace(/(-\d{2})\d+?$/, "$1");
  };

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    return numbers
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .replace(/(-\d{4})\d+?$/, "$1");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === "cpf") {
      formattedValue = formatCPF(value);
    } else if (name === "telefone") {
      formattedValue = formatPhone(value);
    }

    setFormData((prev) => ({ ...prev, [name]: formattedValue }));
  };

  const validateForm = () => {
    const cpfNumbers = formData.cpf.replace(/\D/g, "");
    const phoneNumbers = formData.telefone.replace(/\D/g, "");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (formData.nome.trim().length < 3) {
      toast({ title: "Nome inválido", description: "Por favor, insira seu nome completo.", variant: "destructive" });
      return false;
    }
    if (cpfNumbers.length !== 11) {
      toast({ title: "CPF inválido", description: "Por favor, insira um CPF válido.", variant: "destructive" });
      return false;
    }
    if (phoneNumbers.length < 10) {
      toast({ title: "Telefone inválido", description: "Por favor, insira um telefone válido.", variant: "destructive" });
      return false;
    }
    if (!emailRegex.test(formData.email)) {
      toast({ title: "E-mail inválido", description: "Por favor, insira um e-mail válido.", variant: "destructive" });
      return false;
    }
    return true;
  };

  const sendToGoogleSheets = async (data: typeof formData): Promise<boolean> => {
    if (!GOOGLE_SHEETS_WEBHOOK_URL) {
      console.warn("Google Sheets webhook URL não configurada");
      return true; // Continua mesmo sem webhook configurado
    }

    try {
      // Formata a data no formato brasileiro: DD/MM/YYYY HH:MM:SS
      const now = new Date();
      const dataFormatada = now.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      // Prepara os dados para envio
      const dadosParaEnvio = {
        tipo: "formulario", // Identifica que vem do formulário
        data: dataFormatada,
        nome: data.nome,
        cpf: data.cpf,
        telefone: data.telefone,
        email: data.email,
      };

      console.log("Enviando dados para Google Sheets:", dadosParaEnvio);
      console.log("URL:", GOOGLE_SHEETS_WEBHOOK_URL);

      // Envia dados para Google Sheets
      await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors", // Necessário para Google Apps Script
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dadosParaEnvio),
      });
      
      console.log("Dados enviados para Google Sheets com sucesso");
      return true;
    } catch (error) {
      console.error("Erro ao enviar para Google Sheets:", error);
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Envia dados para Google Sheets
      const sent = await sendToGoogleSheets(formData);

      if (!sent && GOOGLE_SHEETS_WEBHOOK_URL) {
        toast({
          title: "Erro ao enviar dados",
          description: "Tente novamente ou entre em contato pelo WhatsApp.",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      // Marca que o formulário foi preenchido no localStorage
      localStorage.setItem("busca_apreensao_form_preenchido", "true");
      localStorage.setItem("busca_apreensao_form_nome", formData.nome);

      // Dispara evento customizado para atualizar a calculadora
      window.dispatchEvent(new Event("storage"));
      window.dispatchEvent(new CustomEvent("formPreenchido", { detail: { tipo: "busca_apreensao" } }));

      toast({
        title: "Dados enviados com sucesso!",
        description: "Agora você pode usar a calculadora!",
      });

      // Faz scroll suave até a calculadora
      setTimeout(() => {
        document.getElementById("calculadora")?.scrollIntoView({ behavior: "smooth" });
      }, 1000);
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Erro ao enviar dados",
        description: "Tente novamente ou entre em contato pelo WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="nome" className="text-foreground font-medium">
          Nome Completo
        </Label>
        <Input
          id="nome"
          name="nome"
          type="text"
          placeholder="Digite seu nome completo"
          value={formData.nome}
          onChange={handleChange}
          required
          className="h-12 bg-background border-border focus:border-accent focus:ring-accent"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="cpf" className="text-foreground font-medium">
          CPF
        </Label>
        <Input
          id="cpf"
          name="cpf"
          type="text"
          placeholder="000.000.000-00"
          value={formData.cpf}
          onChange={handleChange}
          maxLength={14}
          required
          className="h-12 bg-background border-border focus:border-accent focus:ring-accent"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="telefone" className="text-foreground font-medium">
          Telefone (WhatsApp)
        </Label>
        <Input
          id="telefone"
          name="telefone"
          type="tel"
          placeholder="(00) 00000-0000"
          value={formData.telefone}
          onChange={handleChange}
          maxLength={15}
          required
          className="h-12 bg-background border-border focus:border-accent focus:ring-accent"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-foreground font-medium">
          E-mail
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="seu@email.com"
          value={formData.email}
          onChange={handleChange}
          required
          className="h-12 bg-background border-border focus:border-accent focus:ring-accent"
        />
      </div>

      <Button
        type="submit"
        variant="cta"
        size="xl"
        className="w-full mt-6"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          "Enviando..."
        ) : (
          <>
            <Calculator className="w-5 h-5 mr-2" />
            Calcular Minha Economia e Risco
          </>
        )}
      </Button>

      <p className="text-xs text-muted-foreground text-center mt-4 flex items-center justify-center gap-2">
        <Shield className="w-4 h-4" />
        Seus dados estão protegidos e são sigilosos
      </p>
    </form>
  );
};
