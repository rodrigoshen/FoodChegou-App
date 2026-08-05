import { init } from "@emailjs/browser";
import { Service } from "@angular/core";

@Service()
export class EmailConfigService {
    emailJsInitializationService() {
        init({
            publicKey: "69tJ36zewsjyuBKp0",
            blockHeadless: true,
            blockList: {},
            limitRate : {
                id : "app",
                throttle : 10000
            }
        });
    }
}