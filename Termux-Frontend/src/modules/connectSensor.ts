export class ConnectToTermuxBackend {
    constructor(path: string, redirect: {url?: string}) {
        const targetPath =
            redirect?.url ?
                redirect?.url + '/' + path :
                location.origin + '/' + path;
        
        fetch(targetPath).then(response => {
            if (response.ok) {
                response
            }
        });

    }
}