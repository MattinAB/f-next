"use client";
import { useFormStatus } from "react-dom";

export default function SummitButton({ ...props }) {
  const { pending, data } = useFormStatus();
  if (data) {
    console.log(typeof data);
    const obj = data.entries();
    console.log("Form Data:", obj);
  }
  return (
    <button {...props} disabled={pending} type="submit">
      Submit
    </button>
  );
}
