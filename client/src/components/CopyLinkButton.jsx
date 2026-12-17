import { useState } from "react";

function CopyLinkButton({ url }) {
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <button
      type="button"
      className="copy-link-button"
      onClick={handleCopyLink}
      aria-label="คัดลอกลิงก์"
      title={copied ? "คัดลอกแล้ว" : "คัดลอกลิงก์"}
    >
      {copied ? "✓" : "🔗"}
    </button>
  );
}

export default CopyLinkButton;