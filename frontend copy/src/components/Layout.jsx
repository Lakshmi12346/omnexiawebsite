import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import ActionsButtons from "./ActionsButtons";

const Layout = ({ children }) => {
    return (
        <>
            <Header />
            <main>{children}</main>
            <ActionsButtons />
            <Footer />
        </>
    );
};

export default Layout;
