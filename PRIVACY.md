# StayActive Windows portable privacy notice

Effective: 4 December 2026. Version: Windows portable 0.3.2 preview.
Publisher: AQSAQ SOFT s.r.o., trading as Aqsaq Studio, Czechia.
Privacy and support: aqsaq.soft@gmail.com

## Scope and local operation
This notice covers the Windows portable download. Android on Google Play and the separately prepared Windows Store edition have their own notices. Basic timers and keep-awake work without account sign-in. There is no advertising, analytics SDK, publisher-operated message server or remote crash-reporting SDK in this Windows build.

## Local preferences and text
Preferences, templates, configured conversation IDs, AI endpoint/model settings and protected credentials are stored in local application data. Windows DPAPI protects saved tokens/API keys for your Windows user account; ordinary preferences are not an encrypted vault. Incoming message text, drafts and bounded activity summaries are held in memory rather than deliberately archived by the app. Operating-system paging, diagnostics, clipboard history, device backups and compromised devices are outside that app-level behavior.

## Optional messenger connections
Experimental Teams/Slack adapters read configured conversations using credentials and permissions you supply. They are off until configured and enabled; no registered app, token, platform approval or external subscription is bundled. Account/presence requests go directly to the selected service. Custom mode can automatically send your saved text during a confirmed session, subject to cooldowns and a maximum of 20 attempts per session. Draft modes wait for review. Accepted API requests are not delivery or read receipts. Only use registered, authorized integrations and text you may lawfully process, respecting participants' rights, organization rules and service terms. An installer's opt-in alone does not establish a legal basis for every participant's information.

## Optional AI and clipboard
After explicit AI opt-in, the latest eligible message text, up to 4,000 characters, and a drafting instruction are sent directly to your configured HTTPS provider. The app does not intentionally send the sender name, conversation title or prior chat history in that request. The provider receives ordinary connection information and has its own retention, training, subprocessor and transfer terms. Review those terms before enabling it. This app cannot override them; do not use providers that train on Slack API data contrary to applicable terms. AI results remain drafts for human review. Copy text puts only the chosen output on the Windows clipboard; history, sync and other app access depend on Windows settings. Nothing is read from the clipboard automatically.

## Background, retention and deletion
Sessions start only when you choose Start. Optional keep-awake and subtle mouse activity stop at expiry, Stop or Exit. The window/tray may be hidden according to your preferences; Ctrl+Alt+S or reopening the EXE restores the app, with tray fallback on shortcut conflict. The process remains visible in Task Manager. No startup registration or reboot resume is included.

Stop clears live message drafts; action summaries are bounded and held in memory. Clear saved connections removes current saved keys. Exit clears in-memory text. App settings can be removed from local application data. These actions do not retract sent messages, clipboard copies, provider records or separately retained backups. Manage those with their respective services. No StayActive cloud account exists to delete.

## Website, downloads and support
GitHub hosts the public download repository, releases and this GitHub Pages website and may process request/download information such as IP addresses under its own privacy statement. To display public download counts, the page requests aggregate release statistics from api.github.com without credentials, cookies or local storage. GitHub receives ordinary connection information for that request. These are aggregate file-download counts, not unique visitors or installations; repeated and verification downloads may be included. Checksums and Android installations are excluded. The publisher adds no visitor analytics, cross-site tracking or cookies. Application source stays private. Microsoft, Slack, AI providers, Windows, Google Play and email providers have independent data practices.

If you email support, the publisher and email provider receive your sender address and what you choose to send. We use it to answer your request and retain it only as needed for support and applicable obligations. Do not send credentials, confidential information or real conversations.

## Rights and questions
Contact aqsaq.soft@gmail.com for applicable access, correction, deletion, restriction or other privacy-rights requests concerning data held by the publisher. Where applicable, you may complain to a competent data-protection authority. We cannot remotely retrieve or erase records held only on your PC or by independent providers. Controller/processor roles, legal bases and transfer safeguards must be established for your deployment. This notice preserves mandatory rights and is not a certification of every use. We will update it when app practices change.
