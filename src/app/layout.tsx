import { Metadata } from "next"

const metadata: Metadata = {
    title: {
        default: "Trendy Q Marketing",
        absolute: "Trendy Q Marketing",
        template: "%s | Trendy Q Marketing"
    },
    description: ""
}

export default function Index({children}: 
    {
        children: React.ReactNode
    }
){

    return(

        <html lang="en">
            <body>
                {children}
            </body>
        </html>

    )

}

