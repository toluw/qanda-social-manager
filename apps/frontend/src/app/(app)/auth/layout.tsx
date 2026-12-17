import { LegalLink } from '@gitroom/frontend/components/ui/legal-link.component';
import { APP_NAME } from '@gitroom/frontend/branding';
import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));
export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getT();

  return (
    <MantineWrapper>
      <Toaster />
      <div className="light bg-[#F7F7F7] flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-[#0E0E0E]">
        {/*<style>{`html, body {overflow-x: hidden;}`}</style>*/}
        <ReturnUrlComponent />
        <div className="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] border border-[#E5E5E5] shadow-[0_10px_30px_rgba(14,14,14,0.06)] text-[#0E0E0E] p-[12px] bg-white">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-[#0E0E0E]">
            <a
              href="https://social.qanda.ng"
              className="self-start rounded-[6px] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0E0E] focus-visible:ring-offset-2"
              aria-label={`${APP_NAME} — Home`}
            >
              <LogoTextComponent />
            </a>
            <div className="flex">{children}</div>
            <div className="flex flex-wrap items-center justify-center gap-x-[8px] gap-y-[4px] text-[12px] text-[#525252]">
              <a
                href="https://social.qanda.ng"
                className="inline-block rounded px-[4px] py-[8px] leading-tight underline underline-offset-4 hover:text-[#0E0E0E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0E0E]"
              >
                {t('home', 'Home')}
              </a>
              <span aria-hidden="true">&middot;</span>
              <LegalLink />
            </div>
          </div>
        </div>
        <div className="flex-1 hidden lg:flex flex-col justify-center items-center gap-[20px] px-[40px] text-center text-[#0E0E0E]">
          <h1 className="text-[36px] font-semibold tracking-[-0.02em]">{APP_NAME}</h1>
          <p className="text-[20px] leading-relaxed text-[#525252] max-w-[560px]">
            {t(
              'qanda_content_workspace_description',
              'Connect your channels, plan content, and schedule posts in one workspace.'
            )}
          </p>
        </div>
      </div>
    </MantineWrapper>
  );
}
