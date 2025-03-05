import { getCustomer } from "@/lib/queries/getCustomers";
import { BackButton } from "../../components/back-button";
import CustomerForm from "./customer-form";



export default async function CustomerFormPage({
    searchParams,
}: {
    searchParams: Promise<{[key: string]: string | undefined}>
}){
    try {
        const {customerId} = await searchParams;
        
        //Edit customer form
        if(customerId){
            const customer = await getCustomer(parseInt(customerId));

            if(!customer){
                return (
                    <div className="pt-20">
                        <h2 className="text-2xl mb-2">Customer ID #{customerId} not found</h2>
                        <BackButton title="Go Back"
                        variant="default"/>
                    </div>
                )
            }
            console.log(customer)
            //put customer form component
            return <CustomerForm customer={customer}/>
        }else {
            //new customer form component
           return <CustomerForm />

        }

    } catch (e) {
        if(e instanceof Error) {
            throw e;
        }
    }
}