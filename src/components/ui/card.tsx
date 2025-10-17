import { ReactNode, HTMLAttributes } from "react";
import clsx from "clsx";

//
// 🧱 Card Wrapper
//
interface CardProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: ReactNode;
}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      {...props}
      className={clsx(
        "bg-white rounded-xl shadow-sm border border-gray-200 transition-all hover:shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
}

//
// 📌 Card Header
//
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: ReactNode;
  bordered?: boolean;
}

export function CardHeader({
  className,
  children,
  bordered = true,
  ...props
}: CardHeaderProps) {
  return (
    <div
      {...props}
      className={clsx(
        "p-5 flex flex-col gap-1",
        bordered && "border-b border-gray-100",
        className
      )}
    >
      {children}
    </div>
  );
}

//
// 🏷️ Card Title
//
interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  className?: string;
  children: ReactNode;
}

export function CardTitle({ className, children, ...props }: CardTitleProps) {
  return (
    <h2
      {...props}
      className={clsx("text-lg font-semibold text-gray-900", className)}
    >
      {children}
    </h2>
  );
}

//
// 🧩 Card Description
//
interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  className?: string;
  children: ReactNode;
}

export function CardDescription({
  className,
  children,
  ...props
}: CardDescriptionProps) {
  return (
    <p
      {...props}
      className={clsx("text-sm text-gray-500 leading-relaxed", className)}
    >
      {children}
    </p>
  );
}

//
// 📦 Card Content
//
interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: ReactNode;
}

export function CardContent({
  className,
  children,
  ...props
}: CardContentProps) {
  return (
    <div {...props} className={clsx("p-5", className)}>
      {children}
    </div>
  );
}

//
// 🦶 Card Footer
//
interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: ReactNode;
}

export function CardFooter({ className, children, ...props }: CardFooterProps) {
  return (
    <div
      {...props}
      className={clsx(
        "p-4 border-t border-gray-100 flex items-center",
        className
      )}
    >
      {children}
    </div>
  );
}
