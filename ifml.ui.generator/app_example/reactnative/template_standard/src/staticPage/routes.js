import StaticPageDetail from "./containers/StaticPageDetail";

const defaultPageRoutes = [
  {
    path: "/aboutus",
    element: <StaticPageDetail slug="aboutus" />,
    isStatic: true,
  },
  {
    path: "/contacts",
    element: <StaticPageDetail slug="contacts" />,
    isStatic: true,
  },
  {
    path: "/partners",
    element: <StaticPageDetail slug="partners" />,
    isStatic: true,
  },
  {
    path: "/location",
    element: <StaticPageDetail slug="location" />,
    isStatic: true,
  },
  {
    path: "/bankaccount",
    element: <StaticPageDetail slug="bankaccount" />,
    isStatic: true,
  },
];

const staticPageRoutes = [...defaultPageRoutes];

export default staticPageRoutes;
