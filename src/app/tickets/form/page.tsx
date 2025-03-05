import {getCustomer} from "@/lib/queries/getCustomers"
import { getTicket } from "@/lib/queries/getTicket"
import { BackButton } from "@/app/components/back-button"
import TicketForm from "./ticket-form"

export default async function TicketFormPage({
    searchParams,
}: {
    searchParams: Promise<{[key: string]: string | undefined}>
}){
    try {
        const {customerId, ticketId} = await searchParams

        if(!customerId && !ticketId){
            return (
                <div className="pt-20">
                    <h2 className="text-2xl mb-2">Ticket ID or Customer ID required to load ticket form</h2>
                    <BackButton title="Go Back"
                    variant="default"/>
                </div>
            )
        }

        //New ticket form
        if(customerId){
            const customer = await getCustomer(parseInt(customerId))

            if(!customer){
                return (
                    <div className="pt-20">
                        <h2 className="text-2xl mb-2">Customer ID #{customerId} not found</h2>
                        <BackButton title="Go Back"
                        variant="default"/>
                    </div>
                )
            }

            if(!customer.active){
                return (
                    <div className="pt-20">
                        <h2 className="text-2xl mb-2">Customer ID #{customerId} is not active</h2>
                        <BackButton title="Go Back"
                        variant="default"/>
                    </div>
                )
            }

            //return ticket form
            console.log(customer);
            return <TicketForm customer={customer}/>
        }

        //Edit ticket form
        if(ticketId){
            const ticket = await getTicket(parseInt(ticketId))
            if(!ticket){
                return (
                    <div className="pt-20">
                        <h2 className="text-2xl mb-2">Ticket ID #{ticketId} not found</h2>
                        <BackButton title="Go Back"
                        variant="default"/>
                    </div>
                )
            }

            const customer = await getCustomer(ticket.customerId)

            //return ticket form
            console.log('ticket: ', ticket);
            console.log('customer: ', customer);
            return <TicketForm ticket={ticket} customer={customer}/>
        }

    }catch (e){
        if(e instanceof Error) {
            throw e;
        }
    }
}