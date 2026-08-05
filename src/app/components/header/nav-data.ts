
export interface NavItem {
    routeLink : string;
    icon : string;
    label : string;
}

const navData : NavItem[] = [
   {
        routeLink: "home",
        icon: "/icons/home.svg",
        label: "Home"
    },
    {
        routeLink: "about",
        icon: "/icons/about.svg",
        label: "About Us"
    },
    {
        routeLink: "feature",
        icon: "/icons/feature.svg",
        label: "Features"
    },
    {
        routeLink: "contact",
        icon: "/icons/phone.svg",
        label: "Contact"
    },
    {
        routeLink: "purchase",
        icon: "/icons/bag.svg",
        label: "Purchase"
    }
];

export { navData };