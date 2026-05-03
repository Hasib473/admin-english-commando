import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import ContentManagement from "../Pages/Outlet/ContentManagement";
import UserManagement from "../Pages/Outlet/UserManagement";
import AccessControl from "../Pages/Outlet/AccessControl";
import Financials from "../Pages/Outlet/Finance";

export const router = createBrowserRouter([
    {
        path:'/',
        Component: MainLayout,
        children:[
            {
                index:true,
                Component:ContentManagement
            },
            {
                path:'user-management',
                Component: UserManagement
            },
            {
                path:'access-control',
                Component: AccessControl
            },
            {
                path:'financials',
                Component: Financials
            }
        ]

    }
])