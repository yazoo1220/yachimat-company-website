"use client";
import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

type FormStep = "input" | "confirm";

interface FormData {
  name: string;
  email: string;
  company: string;
  budgetRange: string;
  timeline: string;
  description: string;
}

export default function ContactPage() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [step, setStep] = useState<FormStep>("input");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    budgetRange: "",
    timeline: "",
    description: "",
  });
  const [aiSummary, setAiSummary] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNextStep = () => {
    // TODO: AI要約API連携
    const mockSummary = `
${formData.company || "企業"}からのご相談です。
予算: ${formData.budgetRange || "未指定"}
納期: ${formData.timeline || "未指定"}

要望: ${formData.description.substring(0, 100)}...
    `.trim();
    setAiSummary(mockSummary);
    setStep("confirm");
  };

  const handleSubmit = () => {
    // TODO: フォーム送信処理
    console.log("フォーム送信:", formData);
    alert("ありがとうございます。確認後、ご連絡させていただきます。");
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Page Header */}
      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <Container className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">{t("kicker")}</p>
          <h1 className="text-4xl md:text-5xl font-extrabold">{t("title")}</h1>
          <p className="text-base text-muted max-w-2xl">
            {t("description")}
          </p>
        </Container>
      </section>

      {/* Form Section */}
      <section className="px-6 py-20 lg:px-12">
        <Container className="max-w-2xl mx-auto">
          {/* Step Indicator */}
          <div className="flex items-center gap-2 mb-12">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-black font-semibold text-sm">
              1
            </div>
            <p className="text-sm">{t("steps.0")}</p>
            <div className="flex-1 h-0.5 bg-white/10" />
            <div className={`flex items-center justify-center w-8 h-8 rounded-full font-semibold text-sm ${
              step === "confirm" ? "bg-accent text-black" : "bg-white/10 text-muted"
            }`}>
              2
            </div>
            <p className="text-sm">{t("steps.1")}</p>
          </div>

          {/* Input Step */}
          {step === "input" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    お名前 <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="山田太郎"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-muted focus:border-accent focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    メールアドレス <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="example@company.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-muted focus:border-accent focus:outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  会社名・組織名
                </label>
                <input
                  type="text"
                  name="company"
                  placeholder="株式会社●●"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-muted focus:border-accent focus:outline-none transition"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    予算感
                  </label>
                  <select
                    name="budgetRange"
                    value={formData.budgetRange}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-accent focus:outline-none transition"
                  >
                    <option value="">選択してください</option>
                    <option value="under-30">30万円未満</option>
                    <option value="30-50">30～50万円</option>
                    <option value="50-100">50～100万円</option>
                    <option value="100-200">100～200万円</option>
                    <option value="over-200">200万円以上</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    希望納期
                  </label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-accent focus:outline-none transition"
                  >
                    <option value="">選択してください</option>
                    <option value="asap">1週間以内</option>
                    <option value="1month">1ヶ月以内</option>
                    <option value="3months">3ヶ月以内</option>
                    <option value="flexible">相談して決めたい</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  相談内容 <span className="text-accent">*</span>
                </label>
                <textarea
                  name="description"
                  placeholder="ざっくりとした相談でも構いません。どんな映像をなんの目的で作りたいのか、何に困っているのか、などをお聞かせください。"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-muted focus:border-accent focus:outline-none transition resize-none"
                />
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-muted">
                    AIで下書きを提案 <span className="text-accent">✨</span>
                  </p>
                  <p className="text-xs text-muted">
                    {formData.description.length} / 1000
                  </p>
                </div>
              </div>

              <button 
                onClick={handleNextStep}
                disabled={!formData.name || !formData.email || !formData.description}
                className="w-full px-6 py-3 bg-accent text-black font-medium rounded-lg hover:bg-accent/80 disabled:opacity-50 transition"
              >
                確認画面へ →
              </button>
            </div>
          )}

          {/* Confirm Step */}
          {step === "confirm" && (
            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 space-y-4">
                <h3 className="font-semibold mb-4">入力内容の確認</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted mb-1">お名前</p>
                    <p className="text-white">{formData.name}</p>
                  </div>
                  <div>
                    <p className="text-muted mb-1">メールアドレス</p>
                    <p className="text-white">{formData.email}</p>
                  </div>
                  <div>
                    <p className="text-muted mb-1">会社名</p>
                    <p className="text-white">{formData.company || "未入力"}</p>
                  </div>
                  <div>
                    <p className="text-muted mb-1">予算感</p>
                    <p className="text-white">{formData.budgetRange || "未入力"}</p>
                  </div>
                </div>

                {aiSummary && (
                  <div className="border-t border-white/10 pt-4 mt-4">
                    <p className="text-muted text-xs uppercase tracking-wider mb-2">
                      🤖 AI下書き提案
                    </p>
                    <p className="text-sm text-white/80 whitespace-pre-line">
                      {aiSummary}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep("input")}
                  className="flex-1 px-4 py-3 rounded-lg border border-white/20 text-white hover:bg-white/5 transition"
                >
                  戻る
                </button>
                <button 
                  onClick={handleSubmit}
                  className="flex-1 px-4 py-3 bg-accent text-black font-medium rounded-lg hover:bg-accent/80 transition"
                >
                  送信する →
                </button>
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
