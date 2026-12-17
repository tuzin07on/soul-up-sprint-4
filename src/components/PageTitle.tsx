type PageTitleProps = { title: string; text: string }
export function PageTitle({ title, text }: PageTitleProps) {
  return <section className="bg-mint py-14 md:py-20">
    <title>{`${title} | Soul Up`}</title>
    <div className="mx-auto max-w-6xl px-5">
      <h1 className="font-display text-4xl font-extrabold leading-none tracking-tight text-noite md:text-6xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-7 text-ink">{text}</p>
    </div>
  </section>
}
