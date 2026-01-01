"use client";
import { usePathname } from "next/navigation";
import "./index.css";

import SummitButton from "./submitButton";

export default function FormFields() {
  const pathname = usePathname();

  async function createPost(formData: FormData) {
    const rowFormData = {
      name: (formData.get("name") as string) || "",
      email: (formData.get("email") as string) || "",
      message: (formData.get("message") as string) || "",
    };
    console.log("Form Data Submitted:", rowFormData);
  }
  return (
    <form className="form" action={createPost}>
      <label className="field" htmlFor="name">
        Name:
      </label>
      <input
        className="field input-field"
        type="text"
        id="name"
        name="name"
        required
      />
      <br />
      <label className="field" htmlFor="email">
        Email:
      </label>
      <input
        className="field input-field"
        type="email"
        id="email"
        name="email"
        required
      />
      <br />
      <label className="field" htmlFor="message">
        Message:
      </label>
      <textarea
        className="field input-field text-area-field"
        id="message"
        name="message"
        required
      />
      <br />
      <SummitButton className="submit-button" />
    </form>
  );
}
