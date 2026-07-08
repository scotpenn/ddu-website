"use client";

import { useState } from "react";
import { getSubmissionContext } from "@/lib/submissionContext";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (submitted) {
    return (
      <div className="newsletter-success">
        <strong>已订阅 DDU Insights</strong>
        <p>我们会保持轻量更新，只发送和中小企业线上获客相关的实用观察。</p>
      </div>
    );
  }

  return (
    <form
      className="newsletter-form"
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
          const response = await fetch("/api/newsletter", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(payload)
          });

          if (!response.ok) {
            setError("订阅失败，请稍后重试。");
            return;
          }

          setSubmitted(true);
        } catch {
          setError("订阅失败，请稍后重试。");
        } finally {
          setIsSubmitting(false);
        }
      }}
    >
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div>
        <strong>每月一封 DDU Insights</strong>
        <p>轻量收到关于线上获客、内容、搜索、评价和营销资产管理的实用观察。</p>
      </div>
      <label>
        <span className="sr-only">邮箱地址</span>
        <input required type="email" name="email" placeholder="邮箱地址" />
      </label>
      <button className="button button-primary" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? "订阅中..." : "订阅"}
      </button>
      {error ? <p className="form-error">{error}</p> : null}
    </form>
  );
}
