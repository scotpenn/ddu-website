"use client";

import { useState } from "react";
import { getSubmissionContext } from "@/lib/submissionContext";

export function AssessmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (submitted) {
    return (
      <div className="form-success">
        <strong>提交成功</strong>
        <p>我们已收到你的初步评估申请，会先查看线上入口，再联系你做初步沟通。</p>
      </div>
    );
  }

  return (
    <form
      className="assessment-form"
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
          const response = await fetch("/api/leads", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(payload)
          });

          if (!response.ok) {
            setError("提交失败，请稍后重试或直接通过邮件联系我们。");
            return;
          }

          setSubmitted(true);
        } catch {
          setError("提交失败，请稍后重试或直接通过邮件联系我们。");
        } finally {
          setIsSubmitting(false);
        }
      }}
    >
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-grid">
        <label>
          公司名称
          <input required name="company" />
        </label>
        <label>
          所在城市 / 行业
          <input required name="industry" />
        </label>
        <label>
          联系人
          <input required name="name" />
        </label>
        <label>
          电话 / 邮箱
          <input required name="contact" />
        </label>
      </div>
      <label>
        网站或社媒链接
        <input name="link" placeholder="https://" />
      </label>
      <label>
        目前最想解决的问题
        <textarea name="problem" rows={4} />
      </label>
      <button className="button button-primary wide" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? "提交中..." : "提交初步评估申请"}
      </button>
      {error ? <p className="form-error">{error}</p> : null}
    </form>
  );
}
