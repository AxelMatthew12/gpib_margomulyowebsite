import { Home,DocumentationNews,TataIbadah,Warta,Registration } from "@/pages";

export const routes = [
  {
    name: "Beranda",
    path: "/home",
    element: <Home />,
  },
  {
    name: "Tata Ibadah",
    path: "/tata_ibadah",
    element: <TataIbadah />,
  },
  {
    name: "Warta Jemaat",
    path: "/warta",
    element: <Warta />,
  },
  {
    name: "Dokumenetasi & Berita",
    path: "/documentation_news",
    element: <DocumentationNews />,
  },
  {
    name: "Formulir Pendaftaran",
    path : "/registration",
    element: <Registration />,
  },
];

export default routes;
