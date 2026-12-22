function getClientAppCredentials(account = 'primary') {
    const credentialEnvNames = {
        primary: ['CLIENT_APP_EMAIL', 'CLIENT_APP_PASSWORD'],
        secondary: ['CLIENT_APP_EMAIL_2', 'CLIENT_APP_PASSWORD_2'],
    };
    const envNames = credentialEnvNames[account];

    if (!envNames) {
        throw new Error(`Unsupported client app credential set: ${account}`);
    }

    const [emailKey, passwordKey] = envNames;
    const email = process.env[emailKey];
    const password = process.env[passwordKey];

    if (!email || !password) {
        throw new Error(`Set ${emailKey} and ${passwordKey} environment variables to run these tests.`);
    }

    return { email, password };
}

module.exports = { getClientAppCredentials };
