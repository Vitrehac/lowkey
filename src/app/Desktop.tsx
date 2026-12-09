import { Panel } from '../panel/Panel'
import { Phone } from '../phone/Phone'

export function Desktop() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <div className="mx-auto flex min-h-screen w-full max-w-[1120px] flex-col items-center gap-10 px-6 py-8 lg:flex-row lg:items-center lg:justify-center lg:gap-16">
        <Phone />
        <Panel />
      </div>
    </main>
  )
}
