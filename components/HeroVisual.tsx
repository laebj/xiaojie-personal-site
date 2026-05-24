import Image from "next/image";
import { ArrowUpRight, Brain, FileText, Layers, Wallet } from "lucide-react";
import { imagePath } from "@/lib/site";

const steps = [
  { icon: Brain, text: "用 AI 提高生产力" },
  { icon: FileText, text: "用内容建立信任" },
  { icon: Wallet, text: "用小项目验证赚钱" },
  { icon: Layers, text: "用长期记录形成资产" }
];

export function HeroVisual() {
  return (
    <div className="relative min-h-[440px] overflow-hidden rounded-[28px] border border-ink/10 bg-[#efece5] p-4 shadow-soft sm:p-5">
      <Image
        src={imagePath("/images/hero-workspace.jpg")}
        alt="AI 工作流视觉图"
        fill
        priority
        sizes="(min-width: 1024px) 520px, 100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/24 to-ink/60" />
      <div className="relative flex h-full min-h-[400px] flex-col justify-between rounded-[22px] border border-white/15 bg-ink/58 p-6 text-white backdrop-blur-sm sm:p-8">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.22em] text-white/55">
            Personal OS
          </p>
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
            <ArrowUpRight size={18} />
          </div>
        </div>
        <div className="max-w-sm animate-fade-up">
          <p className="text-sm text-white/58">每天积累一点</p>
          <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            表达、工具、产品、现金流。
          </h2>
        </div>
        <div className="grid gap-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.text}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 text-sm text-white/82"
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Icon size={17} />
                </span>
                {step.text}
              </div>
            );
          })}
        </div>
      </div>
      <div className="absolute bottom-10 right-8 hidden h-24 w-24 animate-float rounded-3xl border border-white/50 bg-white/35 backdrop-blur-md md:block" />
    </div>
  );
}
