export default function Footer() {
  return (
    <footer className="border-t border-warm-brown/20 bg-deep-brown/5 py-8">
      <div className="mx-auto max-w-layout px-6 text-center md:px-10 lg:px-16">
        <p className="font-hand text-lg text-warm-brown/60">
          给Codex写网页的提示词
        </p>
        <p className="mt-2 font-serif text-xs text-ink-green/40">
          © {new Date().getFullYear()} 玛露西尔&apos;s space · 玛露希尔同人插画
        </p>
      </div>
    </footer>
  )
}
