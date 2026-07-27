import {
    MapPinned,
    BadgeCheck,
    CalendarCheck,
    Globe
} from "lucide-react";

const destinationFeatures=[

    {
        id:1,
        icon:<MapPinned size={38}/>,
        title:"Verified Destinations",
        description:"Every destination is carefully selected by travel experts."
    },

    {
        id:2,
        icon:<BadgeCheck size={38}/>,
        title:"Trusted Reviews",
        description:"Thousands of genuine traveler reviews help you choose confidently."
    },

    {
        id:3,
        icon:<CalendarCheck size={38}/>,
        title:"Flexible Packages",
        description:"Customize your trip according to your budget and schedule."
    },

    {
        id:4,
        icon:<Globe size={38}/>,
        title:"Worldwide Coverage",
        description:"Explore unforgettable destinations across every continent."
    }

];

export default destinationFeatures;