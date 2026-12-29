import React from "react";
import { ArrowRight } from "lucide-react";
export default function ReadLink({ work: x }) {
  return (
    <a className="cta" href={"#" + x.id}>
      Read {x.kind === "Poem" ? "poem" : "post"} <ArrowRight />
    </a>
  );
}
