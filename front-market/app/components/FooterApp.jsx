"use client";

import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faTelegram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faMapLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import "@/app/lib/fontawesome";

export default function FooterApp() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer_wrapper">
          <a href="#" className="footer_logo">
            <Image
              src="/icons/logo_footer.svg"
              alt="Гаджетариум"
              width={207}
              height={35}
            />
          </a>
          <div className="footer_social">
            <a target="_blank" href="#">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a target="_blank" href="#">
              <FontAwesomeIcon icon={faTelegram} />
            </a>
            <a target="_blank" href="#">
              <FontAwesomeIcon icon={faTiktok} />
            </a>
            <a target="_blank" href="#">
              <FontAwesomeIcon icon={faEnvelope} />
            </a>
          </div>
          <div className="footer_info">
            <span>Точки самовывоза</span>
            <div className="footer_adress">
              <FontAwesomeIcon icon={faMapLocationDot} />
            </div>
          </div>
          <div className="footer_copyright">
            <span>
              <Link href="/policy">Политика Конфиденциальности.</Link> © 2023
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
