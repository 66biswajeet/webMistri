import React from "react";

export default function TestimonialCard({
  author,
  quote,
}: {
  author: string;
  quote: string;
}) {
  return (
    <blockquote>
      <p>{quote}</p>
      <cite>{author}</cite>
    </blockquote>
  );
}
