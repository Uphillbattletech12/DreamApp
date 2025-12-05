


const awsconfig = {
    Auth: {
        Cognito: {
            region: "us-east-1",
            userPoolId: "us-east-1_eLkWOIpnX",
            userPoolClientId: "1hnmsmft5jl9bb5vf50s61l5v5",
            signUpVerificationMethod: "code",
            loginWith: {
                email: true
            }
        }
    }
};

export default awsconfig;