export default function AuthLayout({children}){
    return(
        <>
        <div className="flex justify-center align-center h-screen w-screen">
            <div className="w-[400px] h[200px] border">
            {children}
            </div>

        </div>
        </>
    )
}