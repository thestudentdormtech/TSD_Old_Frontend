import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "./analyticsTracker";

export default function RouteTracker() {
    const location = useLocation();

    useEffect(() => {
        trackPageView();
    }, [location.pathname]);

    return null;
}