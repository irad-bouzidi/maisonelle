import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { HeaderActions } from "./HeaderActions";
import { MainNav } from "./MainNav";
import { MobileMenu } from "./MobileMenu";
import { StickyHeaderShell } from "./StickyHeaderShell";

/**
 * The unified global header, identical on every route. It always uses the
 * parent-brand look (it sits outside the storefront theme wrappers).
 */
export function Header() {
  return (
    <StickyHeaderShell>
      <Container
        size="wide"
        className="grid h-16 grid-cols-[auto_1fr_auto] items-center gap-2 sm:h-20 lg:grid-cols-[1fr_auto_1fr]"
      >
        <div className="flex items-center gap-1">
          <MobileMenu />
          <div className="hidden lg:block">
            <Logo />
          </div>
        </div>
        <div className="flex justify-center">
          <div className="lg:hidden">
            <Logo />
          </div>
          <MainNav />
        </div>
        <div className="flex justify-end">
          <HeaderActions />
        </div>
      </Container>
    </StickyHeaderShell>
  );
}
