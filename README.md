## Prerequisites
* Power Platform CLI
* node

### good to have
* VS Code Power Pages extension

## Configuration
Edit the constants `pageName`, `language` and `outputDir` in vite.config.ts, and `PORTAL_URI` in requestsServices.ts

Run
```bash
npm i
npm run build
```

Upload the page
```bash
pac pages upload --path "<path to downloaded power pages site>" --modelVersion "2"
```

