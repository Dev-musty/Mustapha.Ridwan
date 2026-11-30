import { useEffect } from "react";

/** Local-dev fallback: forward /resume to the PDF in public/. */
export default function ResumeRedirect() {
  useEffect(() => {
    window.location.replace("/resume.pdf");
  }, []);
  return null;
}
