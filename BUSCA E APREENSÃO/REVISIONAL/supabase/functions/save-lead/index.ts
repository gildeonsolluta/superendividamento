import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface LeadData {
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
}

serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const webhookUrl = Deno.env.get("GOOGLE_SHEETS_WEBHOOK_URL");
    
    if (!webhookUrl) {
      console.error("GOOGLE_SHEETS_WEBHOOK_URL not configured");
      throw new Error("Webhook URL not configured");
    }

    const leadData: LeadData = await req.json();
    console.log("Received lead data:", { ...leadData, cpf: "***" });

    // Send to Google Sheets
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(leadData),
    });

    console.log("Google Sheets response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Google Sheets error:", errorText);
      throw new Error(`Failed to save to Google Sheets: ${response.status}`);
    }

    console.log("Lead saved successfully");

    return new Response(
      JSON.stringify({ success: true, message: "Lead salvo com sucesso" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in save-lead function:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});
