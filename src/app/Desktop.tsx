import { KeypadConcept } from '../panel/KeypadConcept'
import { Panel } from '../panel/Panel'
import { Phone } from '../phone/Phone'

export function Desktop() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <div className="mx-auto flex min-h-screen w-full max-w-[980px] flex-col items-center gap-10 px-6 py-6 lg:flex-row lg:items-start lg:justify-center lg:gap-14">
        <Phone />
        <Panel />
      </div>
      <div className="mx-auto w-full max-w-[980px] px-6 pb-10">
        <KeypadConcept />
      </div>
    </main>
  )
}
