import { WIDTH, SEWA, HANDS, LINE } from './logoPaths.js'

// Original hands and "Sewa" lettering, with "Insurance & Financial Solutions" replacing the old "Insurance" line.
export default function Logo({ light = false }) {
  return (
    <svg className="logo" viewBox={`0 0 ${WIDTH} 125`} role="img" aria-label="Sewa Insurance & Financial Solutions">
      <path fill="#2F7BBD" d="M0 0h125v125H0z" />
      <path fill="#fff" d="M4.5 4.5h116v116h-116z" />
      <path fill="#2F7BBD" d="M8.5 8.5h108v108h-108z" />
      <path fill="#6FACDF" d="M8.5 8.5h54v108h-54z" />
      <g fill="#fff" transform="translate(0 -8.5)">{HANDS.map((d) => <path key={d.slice(0, 20)} d={d} />)}</g>
      <path fill={light ? '#fff' : '#222'} transform="translate(22 -2) scale(.9)" d={SEWA} />
      <path fill={light ? '#E3C582' : '#083464'} transform="translate(145 113)" d={LINE} />
    </svg>
  )
}
