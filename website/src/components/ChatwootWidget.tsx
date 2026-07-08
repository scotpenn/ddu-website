import Script from "next/script";
import { MessageCircle } from "lucide-react";

export function ChatwootWidget() {
  const baseUrl = process.env.NEXT_PUBLIC_CHATWOOT_BASE_URL;
  const websiteToken = process.env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN;

  if (!baseUrl || !websiteToken) {
    return (
      <a className="chat-pill" href="#assessment" aria-label="打开留言入口">
        <MessageCircle size={18} />
        <span>有问题？先留言</span>
      </a>
    );
  }

  return (
    <Script
      id="chatwoot-widget"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          window.chatwootSettings = {
            hideMessageBubble: false,
            position: "right",
            locale: "zh_CN",
            type: "standard",
            launcherTitle: "有问题？先留言"
          };
          (function(d,t) {
            var BASE_URL = ${JSON.stringify(baseUrl)};
            var g = d.createElement(t);
            var s = d.getElementsByTagName(t)[0];
            g.src = BASE_URL + "/packs/js/sdk.js";
            g.defer = true;
            g.async = true;
            s.parentNode.insertBefore(g,s);
            g.onload = function() {
              window.chatwootSDK.run({
                websiteToken: ${JSON.stringify(websiteToken)},
                baseUrl: BASE_URL
              });
            };
          })(document, "script");
        `
      }}
    />
  );
}
