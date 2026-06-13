import { cafeInfo } from '../data/info'
import Icon from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <div className="footer__name">{cafeInfo.name}</div>
          <div className="footer__line">{cafeInfo.address}</div>
          <div className="footer__line">
            <a href={`tel:${cafeInfo.phone}`}>{cafeInfo.phone}</a>
          </div>
        </div>
        <div className="footer__right">
          <a className="footer__insta" href={cafeInfo.instagramUrl} target="_blank" rel="noreferrer">
            <Icon name="instagram" size={16} />
            @{cafeInfo.instagram}
          </a>
          <div className="footer__copy">© {new Date().getFullYear()} 주식회사 북극여우. All rights reserved.</div>
        </div>
      </div>
    </footer>
  )
}
