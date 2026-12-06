import { FEATURED } from './NxHome'
import { NxWorkList } from './NxWorkList'

/* Work: the same rows as Home. For now it shows only the projects on the home
   page; the rest are parked (see docs/updates/2026-12-06.md).
   To bring them back, list every project again:
     import { PROJECTS } from '../data'
     const rest = PROJECTS.map((p) => p.name).filter((n) => !FEATURED.includes(n))
     <NxWorkList names={[...FEATURED, ...rest]} />
*/
export function NxWork() {
  return (
    <div className="nx-page">
      <section className="nx-split nx-intro">
        <p className="nx-label">Work <sup>({FEATURED.length})</sup></p>
        <p className="nx-lead">
          We help ambitious startups and businesses build brands and digital
          products that are ready to compete globally.
        </p>
      </section>
      <NxWorkList names={FEATURED} />
    </div>
  )
}
