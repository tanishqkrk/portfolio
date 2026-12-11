import type { MDXComponents } from "mdx/types";
import Image, { ImageProps } from "next/image";

// Styling lives in the `.prose` rules in app/globals.css.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    a: ({ href = "", ...props }) => {
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          {...props}
        />
      );
    },
    img: (props) => (
      <Image
        sizes="100vw"
        style={{ width: "100%", height: "auto" }}
        {...(props as ImageProps)}
      />
    ),
    Role: ({ title, date }: { title: string; date: string }) => (
      <div className="role">
        <span>{title}</span>
        <span>{date}</span>
      </div>
    ),
    Stack: ({ children }: { children: React.ReactNode }) => (
      <div className="stack">{children}</div>
    ),
    ...components,
  };
}
