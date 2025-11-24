import { createBrowserRouter } from "react-router";

import Layout from "../pages/Layout";
import HomePage from "../pages/HomePage";
import RegistrationPage from "../pages/RegistrationPage";
import SuccessPage from "../pages/SuccessPage";
import ProblemStatementPage from "../pages/ProblemStatementPage";
import NotFoundPage from "../pages/NotFound";

const Router = createBrowserRouter([
    {
        path: "/",
        Component: Layout,
        children: [
            {
                index: true,
                Component: HomePage,
            },
            {
                path: "register",
                Component: RegistrationPage,
            },
            {
                path: "ps",
                Component: ProblemStatementPage,
            },
        ]
    },
    {
        path: "/success",
        Component: SuccessPage,
    },
    {
        path: "*",
        Component: NotFoundPage,
    }
]);

export default Router;
