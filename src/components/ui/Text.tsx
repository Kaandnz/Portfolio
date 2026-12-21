import { Fragment } from "react";

/** Keeps short hyphenated words ("e-ticaret", "e-posta") on one line; browsers would break them after the hyphen. */
export default function Text({ children }: { children: string }) {
  return children.split(/(\be-\p{L}+)/iu).map((piece, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {piece}
      </span>
    ) : (
      <Fragment key={i}>{piece}</Fragment>
    ),
  );
}
