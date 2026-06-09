import { toast } from "sonner";
import { waitControlHide, waitControlShow } from "../components/Controls/WaitControl";

const urlBase = 'https://localhost:7217/api/';

export class RestClient {

    static GetTokenAuthentication = (
        url,
        request,
        activeWaitControl = true,
        isEvaluateMessage = true,
    ) => {
        if (activeWaitControl) {
            waitControlShow();
        }

        const bodyJson = {
        grant_type: 'password',
        usuarioId: request.usuarioId, // <-- Asegurar que apunte a 'usuarioId' que viene de tu state
        password: request.password
    };

        return fetch(`${urlBase}${url}`, {
            method: 'POST',
            body: JSON.stringify(bodyJson),
            headers: {
            'Content-Type': 'application/json', // <-- Avisamos al backend que es un JSON
            'Accept': 'application/json'
            }
        })
            .then(response => {
                //TODO Validations
                
                if (response && response.status && response.status >= 400) {
                    // Para cualquier otro error (como el 400 Bad Request que estás recibiendo)
                    toast.error('Ha ocurrido un error al procesar la solicitud, si el error persiste, por favor contacte al administrador del sistema.');  
            
                    // Forzamos el retorno del objeto controlador para romper el flujo normal
                    return { error: true, usuarioAutenticado: false };
                }

                return response.json();
                
            }).then(response => {
                if (activeWaitControl) {
                    waitControlHide();
                }

                if (response && response.error) {
                    return response; 
                } 

                return response;
            })
    }

}

const showValidationMessage = (response) => {
    if (response && response.message) {
        toast.warning(response.message);
    }
}