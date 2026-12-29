export const author = "Adelani Festus Olaniyi",
  art = (n) => "/art/" + n + ".webp",
  go = (s) => (location.hash = s);
export function signin() {
  sessionStorage.back = location.hash.slice(1) || "home";
  go("login");
}
