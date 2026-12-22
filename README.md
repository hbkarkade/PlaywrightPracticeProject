# PlaywrightPracticeProject

## Test credentials

Tests that log in to the client app read credentials from environment variables.
Set these in your local shell before running the tests; do not commit credentials
or Playwright storage-state files.

```powershell
$env:CLIENT_APP_EMAIL = "<primary account email>"
$env:CLIENT_APP_PASSWORD = "<primary account password>"
```

The data-driven tests also use a secondary account. Set these variables when
running that test:

```powershell
$env:CLIENT_APP_EMAIL_2 = "<secondary account email>"
$env:CLIENT_APP_PASSWORD_2 = "<secondary account password>"
```

For GitHub Actions, add the corresponding values as repository Actions secrets.
The workflow maps these secrets to the test environment.
