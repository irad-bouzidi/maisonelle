export default function BeautyLayout({ children }: LayoutProps<"/beauty">) {
  return (
    <div data-theme="beauty" className="flex flex-1 flex-col">
      {children}
    </div>
  );
}
