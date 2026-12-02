import mutaevaOlgaYurevna from "@/lib/physicians/detskij-psikhiatr-mutaeva-olga-yurev.json";
import atakishievaValentinaAlekseevna from "@/lib/physicians/atakishieva-valentina-alekseevna.json";
import bobrovskiyOlegGennadevich from "@/lib/physicians/bobrovskiy-oleg-gennadevich.json";
import borisovaElenaAlekseevna from "@/lib/physicians/borisova-elena-alekseevna.json";
import grigoriadisLarisaFeodosievna from "@/lib/physicians/detskij-endokrinolog-grigoriadis-la.json";
import zavgorodnyayaElenaNikolaevna from "@/lib/physicians/zavgorodnyaya-elena-nikolaevna.json";
import zadorozhnikovaDaryaSergeevna from "@/lib/physicians/zadorozhnikova-darya-sergeevna.json";
import zakrevskayaNelliGennadevna from "@/lib/physicians/defektolog-zakrevskaya-nelli-gennad.json";
import kesaonovAleksandrIgorevich from "@/lib/physicians/kesaonov-aleksandr-igorevich.json";
import kirchanovaYuliyaStanislavovna from "@/lib/physicians/kirchanova-yuliya-stanislavovna.json";
import kronElenaIvanovna from "@/lib/physicians/vrach-psikhiatr-kron-elena-ivanovna.json";
import kumratovaNatalyaAleksandrovna from "@/lib/physicians/kumratova-natalya-aleksandrovna.json";
import makhitarovSamvelMikhaylovich from "@/lib/physicians/makhitarov-samvel-mikhaylovich.json";
import mininYuriyVladimirovich from "@/lib/physicians/minin-yuriy-vladimirovich.json";
import nartovaLarisaAlekseevna from "@/lib/physicians/nartova-larisa-alekseevna.json";
import puchkovaAnastasiyaAndreevna from "@/lib/physicians/klinicheskij-psikholog-puchkova-anasta.json";
import rakhmatulinaElenaNikolaevna from "@/lib/physicians/vrach-uzi-rakhmatulina-elena-nikolaevn.json";
import rimikhanovaLuizaRimikhanovna from "@/lib/physicians/rimikhanova-luiza-rimikhanovna.json";
import stepanyanViktoriyaVladimirovna from "@/lib/physicians/elementor-1212.json";
import stepurinaAnnaAndreevna from "@/lib/physicians/stepurina-anna-andreevna.json";
import fomenkoOksanaAnatolevna from "@/lib/physicians/dermatolog-fomenko-oksana-anatolev.json";
import shemyakinaVeraNikolaevna from "@/lib/physicians/shemyakina-vera-nikolaevna.json";

export type DirectoryEntry = {
  profile: { name: string; path: string; photo: string; booking: string; specialties: string[]; position?: string };
  intakeNote?: string;
};

export const specialists: DirectoryEntry[] = [
  {
    profile: mutaevaOlgaYurevna,
  },
  {
    profile: atakishievaValentinaAlekseevna,
  },
  {
    profile: bobrovskiyOlegGennadevich,
  },
  {
    profile: borisovaElenaAlekseevna,
  },
  {
    profile: grigoriadisLarisaFeodosievna,
  },
  {
    profile: zavgorodnyayaElenaNikolaevna,
  },
  {
    profile: zadorozhnikovaDaryaSergeevna,
  },
  {
    profile: zakrevskayaNelliGennadevna,
  },
  {
    profile: kesaonovAleksandrIgorevich,
  },
  {
    profile: kirchanovaYuliyaStanislavovna,
    intakeNote: "запись к терапевту с 18 лет",
  },
  {
    profile: kronElenaIvanovna,
  },
  {
    profile: kumratovaNatalyaAleksandrovna,
  },
  {
    profile: makhitarovSamvelMikhaylovich,
  },
  {
    profile: mininYuriyVladimirovich,
  },
  {
    profile: nartovaLarisaAlekseevna,
  },
  {
    profile: puchkovaAnastasiyaAndreevna,
  },
  {
    profile: rakhmatulinaElenaNikolaevna,
  },
  {
    profile: rimikhanovaLuizaRimikhanovna,
  },
  {
    profile: stepanyanViktoriyaVladimirovna,
  },
  {
    profile: stepurinaAnnaAndreevna,
  },
  {
    profile: fomenkoOksanaAnatolevna,
  },
  {
    profile: shemyakinaVeraNikolaevna,
  },
];
