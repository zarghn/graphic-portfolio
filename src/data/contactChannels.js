import { PROFILE } from "./profile.js";

export const CONTACT_CHANNELS = [
  { no: "01", course: "AP\u00c9RITIF", name: "Behance", display: "behance.net/zarghn", copyVal: PROFILE.behance, href: PROFILE.behance, ext: true },
  { no: "02", course: "AMUSE-BOUCHE", name: "Pinterest", display: "pinterest.com/zarghnn", copyVal: PROFILE.pinterest, href: PROFILE.pinterest, ext: true },
  { no: "03", course: "ENTR\u00c9E", name: "LinkedIn", display: "linkedin.com/in/zarghn", copyVal: PROFILE.linkedin, href: PROFILE.linkedin, ext: true },
  { no: "04", course: "MAIN COURSE", name: "Telegram", display: "@zar_ghn1", copyVal: "@zar_ghn1", href: PROFILE.telegram, ext: true },
  { no: "05", course: "DIGESTIF", name: "Email", display: PROFILE.email, copyVal: PROFILE.email, href: "mailto:" + PROFILE.email, ext: false },
  { no: "06", course: "RESERVATION", name: "Phone", display: PROFILE.phoneDisplay, copyVal: "+989058104747", href: PROFILE.phoneHref, ext: false },
];
