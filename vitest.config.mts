import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
    test: {
        // Environnement par défaut : node (routes API, utilitaires).
        // Les tests de composants/hooks déclarent `@vitest-environment jsdom`.
        //
        // ATTENTION, piège Windows : lancés depuis Git Bash, TOUS les tests
        // échouent sur « failed to find the runner » ou « failed to find the
        // current suite ». Ce n'est ni la config, ni les versions, ni
        // node_modules : Git Bash donne un `process.cwd()` avec la lettre de
        // lecteur en minuscule (« c:/… »), Node traite alors « c:/…/vitest » et
        // « C:/…/vitest » comme deux modules distincts, et le test importe une
        // autre instance de vitest que celle du worker. Déclarer `root` ne
        // suffit pas, la casse vient du process lui-même.
        //   -> lancer `npm test` depuis PowerShell ou cmd, pas depuis Git Bash.
        // La CI tourne sur ubuntu-latest, où le problème n'existe pas.
        pool: "forks",
        environment: "node",
        globals: true,
        include: ["src/**/*.{test,spec}.{ts,tsx}"],
    },
});
