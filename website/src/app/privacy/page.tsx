import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata = {
  title: "隐私政策"
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="simple-page">
        <div className="container">
          <h1>隐私政策</h1>
          <p>DDU MEDIA 会仅为初步沟通、资料发送和服务评估目的收集你提交的信息。</p>
          <p>正式上线前，本页会根据最终表单、分析工具和聊天工具配置补充完整条款。</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
