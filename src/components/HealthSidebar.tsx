import { Heart, Activity, Lightbulb, Shield, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { getRandomHealthTip } from "@/lib/symptomAnalyzer";
import { useState, useEffect } from "react";

export function HealthSidebar() {
  const [tip, setTip] = useState(getRandomHealthTip());

  useEffect(() => {
    const interval = setInterval(() => setTip(getRandomHealthTip()), 15000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: Activity, label: "Symptom Analysis", desc: "AI-powered diagnosis" },
    { icon: Shield, label: "Precautions", desc: "Safety recommendations" },
    { icon: Heart, label: "Health Tips", desc: "Daily wellness advice" },
    { icon: Phone, label: "Emergency Alert", desc: "Critical care guidance" },
  ];

  return (
    <div className="h-full flex flex-col p-4 space-y-6">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-teal-gradient flex items-center justify-center shadow-teal">
          <Heart className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-display font-bold text-base leading-tight">MediBot</h1>
          <p className="text-[10px] text-muted-foreground">AI Health Assistant</p>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Features</p>
        {features.map((f, i) => (
          <motion.div
            key={f.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-accent transition-colors cursor-default"
          >
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <f.icon className="w-4 h-4 text-medical-teal" />
            </div>
            <div>
              <p className="text-xs font-medium">{f.label}</p>
              <p className="text-[10px] text-muted-foreground">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Health Tip */}
      <div className="mt-auto">
        <div className="bg-accent rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5 text-medical-amber" />
            <span className="text-xs font-semibold">Health Tip</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{tip}</p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-border pt-3">
        <p className="text-[10px] text-muted-foreground leading-relaxed">
          ⚕️ This chatbot provides preliminary health insights only. It is not a substitute for professional medical advice, diagnosis, or treatment.
        </p>
      </div>
    </div>
  );
}
