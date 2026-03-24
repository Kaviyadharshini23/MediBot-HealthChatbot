import { motion } from "framer-motion";
import { Bot, User, AlertTriangle, Stethoscope, Shield, Pill } from "lucide-react";
import type { AnalysisResult } from "@/lib/symptomAnalyzer";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  analysis?: AnalysisResult;
}

const severityColors: Record<string, string> = {
  low: "bg-medical-green-light text-medical-green",
  moderate: "bg-accent text-accent-foreground",
  high: "bg-medical-coral-light text-medical-coral",
  critical: "bg-destructive/10 text-destructive",
};

const severityBadge: Record<string, string> = {
  low: "Low",
  moderate: "Moderate",
  high: "High",
  critical: "Critical",
};

export function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser ? "bg-medical-navy text-primary-foreground" : "bg-teal-gradient text-primary-foreground"
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      {/* Content */}
      <div className={`max-w-[80%] space-y-3 ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? "bg-medical-navy text-primary-foreground rounded-br-md"
              : "bg-card shadow-soft rounded-bl-md border border-border"
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>

        {/* Analysis Results */}
        {message.analysis && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-3"
          >
            {/* Emergency Alert */}
            {message.analysis.conditions.some((c) => c.emergency) && (
              <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-destructive">🚨 Emergency Alert</p>
                  <p className="text-xs text-destructive/80 mt-1">
                    Your symptoms may indicate a serious condition. Please seek immediate medical attention or call emergency services.
                  </p>
                </div>
              </div>
            )}

            {/* Conditions */}
            {message.analysis.conditions.map((condition, i) => (
              <motion.div
                key={condition.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="bg-card border border-border rounded-xl p-4 shadow-soft space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-medical-teal" />
                    <span className="font-display font-semibold text-sm">{condition.name}</span>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${severityColors[condition.severity]}`}>
                    {severityBadge[condition.severity]}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">{condition.description}</p>

                {/* Probability bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Likelihood</span>
                    <span className="font-medium">{Math.round(condition.probability * 100)}%</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${condition.probability * 100}%` }}
                      transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
                      className="h-full bg-teal-gradient rounded-full"
                    />
                  </div>
                </div>

                {/* Precautions */}
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Shield className="w-3.5 h-3.5 text-medical-amber" />
                    <span className="text-xs font-semibold">Precautions</span>
                  </div>
                  <ul className="space-y-1">
                    {condition.precautions.map((p, j) => (
                      <li key={j} className="text-xs text-muted-foreground flex items-start gap-1.5">
                        <span className="text-medical-amber mt-0.5">•</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Remedies */}
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Pill className="w-3.5 h-3.5 text-medical-green" />
                    <span className="text-xs font-semibold">Suggested Remedies</span>
                  </div>
                  <ul className="space-y-1">
                    {condition.remedies.map((r, j) => (
                      <li key={j} className="text-xs text-muted-foreground flex items-start gap-1.5">
                        <span className="text-medical-green mt-0.5">•</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {condition.consultDoctor && (
                  <div className="bg-accent rounded-lg px-3 py-2 flex items-center gap-2">
                    <Stethoscope className="w-3.5 h-3.5 text-medical-teal" />
                    <span className="text-xs font-medium text-accent-foreground">
                      Consult a doctor for proper diagnosis
                    </span>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Follow-up Questions */}
            {message.analysis.followUpQuestions.length > 0 && (
              <div className="bg-card border border-border rounded-xl p-4 shadow-soft">
                <p className="text-xs font-semibold mb-2">To help narrow down, can you tell me:</p>
                <ul className="space-y-1.5">
                  {message.analysis.followUpQuestions.map((q, i) => (
                    <li key={i} className="text-xs text-muted-foreground">
                      {i + 1}. {q}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Health Tip */}
            <div className="bg-medical-mint/50 rounded-xl px-4 py-3">
              <p className="text-xs text-medical-teal font-medium">
                💡 Health Tip: {message.analysis.healthTip.replace(/^[^\s]+\s/, "")}
              </p>
            </div>
          </motion.div>
        )}

        <p className={`text-[10px] text-muted-foreground ${isUser ? "text-right" : "text-left"}`}>
          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </p>
      </div>
    </motion.div>
  );
}
