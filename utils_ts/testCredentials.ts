const credentialEnvNames = {
    primary: {
        email: 'CLIENT_APP_EMAIL',
        password: 'CLIENT_APP_PASSWORD',
    },
    secondary: {
        email: 'CLIENT_APP_EMAIL_2',
        password: 'CLIENT_APP_PASSWORD_2',
    },
} as const;

type CredentialSet = keyof typeof credentialEnvNames;

export function getClientAppCredentials(account: CredentialSet = 'primary'): {
    email: string;
    password: string;
} {
    const envNames = credentialEnvNames[account];
    const email = process.env[envNames.email];
    const password = process.env[envNames.password];

    if (!email || !password) {
        throw new Error(`Set ${envNames.email} and ${envNames.password} environment variables to run these tests.`);
    }

    return { email, password };
}
