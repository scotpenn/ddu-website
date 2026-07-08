import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata = {
  title: "使用条款"
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="simple-page">
        <div className="container">
          <h1>使用条款</h1>
          <p>本网站内容用于介绍 DDU MEDIA 的服务、方法论和资源，不构成具体结果承诺。</p>
          <p>正式上线前，本页会根据最终服务、下载资料和表单流程补充完整条款。</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
