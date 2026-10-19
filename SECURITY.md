# Security

## Reporting a problem

To report a security problem with Mortgage Tools by Jenny (the server at `https://mcp.jenny.mortgage/mcp`) or with the website `jenny.mortgage`, email:

**info@jenny.mortgage**

The same contact is published at https://jenny.mortgage/.well-known/security.txt

Please do not open a public issue for a security problem.

## What to include

- What you found and where (the address, the tool name, the request you sent).
- The steps to reproduce it.
- What you think the effect is.

Please do not include anyone's personal information in a report.

## Scope

- The service has no accounts and no sign-in, and it does not store the figures sent to it.
- This repository holds documentation and the connector kit (configuration and a stdio bridge). The server's source code is not published here.
- Please keep testing light: do not flood the service with requests. It limits requests per network address.
