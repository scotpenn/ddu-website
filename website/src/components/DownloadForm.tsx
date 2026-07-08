"use client";

import { useState } from "react";
import { getSubmissionContext } from "@/lib/submissionContext";

export function DownloadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState("");
  const [error, setError] = useState("");

  if (submitted) {
    return (
      <div className="download-success">
        <strong>已收到申请</strong>
        <p>自检清单会发送到你的邮箱。我们也会把你加入轻量 DDU Insights 订阅。</p>
        {downloadUrl ? (
          <a className="button button-secondary wide" href={downloadUrl}>
            直接打开自检清单
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <form
      className="resource-download-form"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");
        setIsSubmitting(true);
        const formData = new FormData(event.currentTarget);
        const payload = {
          ...Object.fromEntries(formData.entries()),
          ...getSubmissionContext(window.location.href, document.referrer)
        };

        try {
          const response = await fetch("/api/resource-downloads", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(payload)
          });

          if (!response.ok) {
            setError("提交失败，请稍后重试。");
            return;
          }

          const body = (await response.json()) as { downloadUrl?: string };
          setDownloadUrl(body.downloadUrl || "");
          setSubmitted(true);
        } catch {
          setError("提交失败，请稍后重试。");
        } finally {
          setIsSubmitting(false);
        }
      }}
    >
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input required type="email" name="email" placeholder="邮箱地址" aria-label="邮箱地址" />
      <input name="company" placeholder="公司名称（可选）" aria-label="公司名称" />
      <input name="industry" placeholder="行业（可选）" aria-label="行业" />
      <label className="checkbox-line">
        <input name="subscribe" type="checkbox" defaultChecked value="yes" />
        <span>订阅 DDU Insights</span>
      </label>
      <button className="button button-primary wide" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? "提交中..." : "获取自检清单"}
      </button>
      {error ? <p className="form-error">{error}</p> : null}
    </form>
  );
}
