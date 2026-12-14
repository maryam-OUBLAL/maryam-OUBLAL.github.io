/** Fond « aurora » : halos colorés qui dérivent lentement (CSS, transformations uniquement). */
export default function Aurora() {
  return (
    <div className="aurora pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
      <div className="aurora__blob aurora__blob--1" />
      <div className="aurora__blob aurora__blob--2" />
      <div className="aurora__blob aurora__blob--3" />
      <div className="aurora__noise" />
    </div>
  )
}
