export default function MomentsLayout({ children }: LayoutProps<"/moments">) {
  return (
    <div data-theme="moments" className="flex flex-1 flex-col">
      {children}
    </div>
  );
}
