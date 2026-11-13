import NextLink from "next/link";
import type { ComponentProps } from "react";
// Avoid background requests for every catalogue link on mobile and free hosting.
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
