import Icon from './Icon'

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        CANADA<span>LIFE</span>
      </div>
      <div className="pastille">
        <Icon nom="lieu" taille={14} />
        Toronto
      </div>
    </header>
  )
}
