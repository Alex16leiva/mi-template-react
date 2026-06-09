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

        const formData = new URLSearchParams();
        formData.append('grant_type', 'password');
        formData.append('usuarioId', request.userName);
        formData.append('password', request.password);

        return fetch(`${urlBase}${url}`, {
            method: 'POST',
            body: formData.toString(),
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            }
        })
            .then(response => {
                //TODO Validations

                if (response && response.status && response.status === 404) {
                    return response;
                }

                if (response.stack || response.TypeError) {
                    return response;
                }

                return response.json();
            }).then(response => {
                if (activeWaitControl) {
                    waitControlHide();
                }

                return isEvaluateMessage ? showValidationMessage(response) : response;
            })
    }

}