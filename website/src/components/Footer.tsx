import Link from "next/link";
import { ChatwootWidget } from "@/components/ChatwootWidget";

export function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-shell">
          <div>
            <strong>DDU MEDIA</strong>
            <p>帮助中小企业把零散推广变成持续获客系统。</p>
          </div>
          <nav className="footer-links" aria-label="页脚导航">
            <Link href="/resources">Resources</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/privacy">隐私政策</Link>
            <Link href="/terms">使用条款</Link>
          </nav>
        </div>
      </footer>

      <ChatwootWidget />
    </>
  );
}
