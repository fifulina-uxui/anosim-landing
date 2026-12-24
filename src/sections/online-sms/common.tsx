/* Адаптивные типографические элементы страницы Online SMS:
 * Web (Figma): Label 20/28, H2 48/56, подзаголовок 20/28
 * Mobile (Figma): Label 16/24, H2 32/40, подзаголовок 16/24 */

export function PageLabel({ children }: { children: string }) {
  return (
    <span className="relative inline-block w-fit text-base leading-6 text-text-secondary lg:text-xl lg:leading-7">
      <span className="relative z-10">{children}</span>
      <span
        className="absolute left-0 right-0 top-[14px] h-2 bg-brand-base-line lg:top-[18px]"
        aria-hidden="true"
      />
    </span>
  )
}

export function PageHeading({
  title,
  description,
  center = true,
}: {
  title: string
  description?: string
  center?: boolean
}) {
  return (
    <div className={`flex flex-col gap-2 ${center ? 'items-center text-center' : 'items-start text-left'}`}>
      <h2 className="text-[32px] font-semibold leading-10 text-text-main lg:text-5xl lg:leading-[56px]">
        {title}
      </h2>
      {description && (
        <p className="max-w-[600px] text-base leading-6 text-text-main lg:text-xl lg:leading-7">
          {description}
        </p>
      )}
    </div>
  )
}
