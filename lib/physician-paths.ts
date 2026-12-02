const physicianPaths = new Set([
  "/vrachi-kliniki-amadeya-kids/atakishieva-valentina-alekseevna/",
  "/vrachi-kliniki-amadeya-kids/bobrovskiy-oleg-gennadevich/",
  "/vrachi-kliniki-amadeya-kids/borisova-elena-alekseevna/",
  "/detskij-endokrinolog-grigoriadis-la/",
  "/vrachi-kliniki-amadeya-kids/zavgorodnyaya-elena-nikolaevna/",
  "/vrachi-kliniki-amadeya-kids/zadorozhnikova-darya-sergeevna/",
  "/defektolog-zakrevskaya-nelli-gennad/",
  "/vrachi-kliniki-amadeya-kids/kesaonov-aleksandr-igorevich/",
  "/vrach-psikhiatr-kron-elena-ivanovna/",
  "/vrachi-kliniki-amadeya-kids/kumratova-natalya-aleksandrovna/",
  "/vrachi-kliniki-amadeya-kids/makhitarov-samvel-mikhaylovich/",
  "/vrachi-kliniki-amadeya-kids/minin-yuriy-vladimirovich/",
  "/detskij-psikhiatr-mutaeva-olga-yurev/",
  "/vrachi-kliniki-amadeya-kids/nartova-larisa-alekseevna/",
  "/klinicheskij-psikholog-puchkova-anasta/",
  "/vrach-uzi-rakhmatulina-elena-nikolaevn/",
  "/vrachi-kliniki-amadeya-kids/rimikhanova-luiza-rimikhanovna/",
  "/elementor-1212/",
  "/vrachi-kliniki-amadeya-kids/stepurina-anna-andreevna/",
  "/dermatolog-fomenko-oksana-anatolev/",
  "/vrachi-kliniki-amadeya-kids/shemyakina-vera-nikolaevna/",
  "/vrachi-kliniki-amadeya-kids/kirchanova-yuliya-stanislavovna/"
]);

export function isPhysicianPath(path: string | null) {
  return physicianPaths.has((path ?? "").replace(/\/$/, "") + "/");
}
