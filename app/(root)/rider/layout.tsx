import ShareLocation from "./sharelocation/page";


function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <ShareLocation />
            {children}
        </>
    );
}

export default Layout;