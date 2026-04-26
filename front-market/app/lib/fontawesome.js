import { library } from "@fortawesome/fontawesome-svg-core";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

import {
  faAngleLeft,
  faAngleRight,
  faArrowLeft,
  faArrowRight,
  faCartShopping,
  faEnvelope,
  faMapLocationDot,
  faTrashCan,
} from "@fortawesome/free-solid-svg-icons";

import {
  faApple,
  faCcMastercard,
  faCcPaypal,
  faCcVisa,
  faGooglePay,
  faInstagram,
  faTelegram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";

config.autoAddCss = false;

library.add(
  faTelegram,
  faCartShopping,
  faArrowRight,
  faArrowLeft,
  faMapLocationDot,
  faInstagram,
  faTiktok,
  faEnvelope,
  faAngleRight,
  faAngleLeft,
  faTrashCan,
  faCcPaypal,
  faCcMastercard,
  faCcVisa,
  faGooglePay,
  faApple
);
