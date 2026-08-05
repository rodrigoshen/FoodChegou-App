                                    import { inject, Service } from "@angular/core";
import { send } from "@emailjs/browser";
import { EmailConfigService } from "./email.config";

export interface EmailServiceParams {
    name : string;
    email : string;
    description : string;
}

@Service()
export class EmailService {

    emailConfigService : EmailConfigService = inject(EmailConfigService);

    async startEmailService() {
        this.emailConfigService.emailJsInitializationService();
    }

    async sendEmail( { name, email, description } : EmailServiceParams) {
     
        this.startEmailService();
        
        send(
            "service_x3eu8rr",
            "template_n5jz7qy",
            { name, email, description },
        ).then(
            (response) => {
                console.log("SUCCESS!", response.status, response.text);
            },
            (error) => {
                console.log("Failed...", error);
            }
        )

        

    }


}