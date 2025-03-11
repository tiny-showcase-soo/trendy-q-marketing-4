import './index.css'

import { Metadata } from "next"

export const metadata: Metadata = {
    title: {
        default: "Trendy Q Marketing",
        absolute: "Trendy Q Marketing",
        template: "%s | Trendy Q Marketing"
    },
    description: "Explore a wide range of healthcare products at TrendyQ Marketing. Enjoy free shipping within Malaysia and discover top-quality products designed to meet your healthcare needs. Join our community today!"
}

export default function Index({children, navigation}: 
    {
        children: React.ReactNode,
        navigation: React.ReactNode
    }
){

    return(

        <html lang="en">
            <body>
                {navigation}
                {children}
            </body>
        </html>

    )

}

