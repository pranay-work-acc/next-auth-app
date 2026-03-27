import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"


export default async function dashboard(){
    const session = await getServerSession();
    if(!session){
        redirect("/login");
    }
    return(
        <h1>Welcome to Dashboard</h1>
    )
}